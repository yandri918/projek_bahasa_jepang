import asyncio
import csv
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parents[3]
CSV_PATH = ROOT / "docs" / "audit-ubt-2027-01-02" / "choukai-audio-list.csv"
OUT_DIR = ROOT / "apps" / "ubt" / "public" / "audio" / "choukai"

FEMALE_VOICE = "ja-JP-NanamiNeural"
MALE_VOICE = "ja-JP-KeitaNeural"
RATE = "-8%"
CONCURRENCY = 6
MAX_RETRIES = 3


def pick_voice(prompt_ja: str, idx: int) -> str:
    if "男" in prompt_ja and "女" not in prompt_ja:
        return MALE_VOICE
    if "女" in prompt_ja and "男" not in prompt_ja:
        return FEMALE_VOICE
    return FEMALE_VOICE if idx % 2 == 0 else MALE_VOICE


async def synth_one(sem: asyncio.Semaphore, row: dict, idx: int, stats: dict) -> None:
    qid = row["questionId"].strip()
    text = (row["audioText"] or row["promptJa"] or "").strip()
    if not qid or not text:
        stats["skipped"] += 1
        return

    out_file = OUT_DIR / f"{qid}.mp3"
    if out_file.exists() and out_file.stat().st_size > 0:
        stats["skipped"] += 1
        return

    voice = pick_voice(row.get("promptJa", ""), idx)
    async with sem:
        for attempt in range(1, MAX_RETRIES + 1):
            try:
                communicate = edge_tts.Communicate(text, voice, rate=RATE)
                await communicate.save(str(out_file))
                if out_file.exists() and out_file.stat().st_size > 0:
                    stats["generated"] += 1
                    done = stats["generated"] + stats["skipped"]
                    if done % 50 == 0:
                        print(f"Progress: {done}/{stats['total']}", flush=True)
                    return
            except Exception as exc:
                if out_file.exists() and out_file.stat().st_size == 0:
                    out_file.unlink(missing_ok=True)
                if attempt == MAX_RETRIES:
                    stats["failed"].append((qid, str(exc)))
                else:
                    await asyncio.sleep(1.5 * attempt)


async def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with CSV_PATH.open("r", encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))

    stats = {"total": len(rows), "generated": 0, "skipped": 0, "failed": []}
    sem = asyncio.Semaphore(CONCURRENCY)
    await asyncio.gather(*(synth_one(sem, row, i, stats) for i, row in enumerate(rows)))
    print(
        f"DONE total={stats['total']} generated={stats['generated']} "
        f"skipped={stats['skipped']} failed={len(stats['failed'])}"
    )
    if stats["failed"]:
        for qid, err in stats["failed"][:10]:
            print(f"FAIL {qid}: {err}")


if __name__ == "__main__":
    asyncio.run(main())
