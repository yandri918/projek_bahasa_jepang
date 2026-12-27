"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Camera,
  Database,
  History,
  ImagePlus,
  Lightbulb,
  Loader2,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import type { ScanKanjiResponse } from "@/app/api/scan-kanji/route";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";

interface SavedScanRecord {
  id: string;
  scannedAt: string;
  detected_ja: string;
  reading_hiragana: string;
  translation_id: string;
  wordCount: number;
}

const HISTORY_KEY = "ai_sensei_kanji_scan_history_v1";

function speakJa(text: string, rate = 0.88) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}

function parseJlptNum(raw: string): 1 | 2 | 3 | 4 | 5 {
  const m = raw.match(/[1-5]/);
  const n = m ? Number(m[0]) : 4;
  if (n === 1 || n === 2 || n === 3 || n === 4 || n === 5) return n;
  return 4;
}

/** Kompres gambar di sisi klien (maks 1024px JPEG) agar cepat & hemat kuota HP */
async function compressImageFile(file: File): Promise<{ base64: string; previewUrl: string }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      const maxDim = 896;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas tidak didukung."));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
      resolve({ base64: dataUrl, previewUrl: dataUrl });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      reject(new Error("Gagal membaca file gambar."));
    };
    img.src = objUrl;
  });
}

export default function ScanKanjiPage() {
  const learning = useLearning();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [focusHint, setFocusHint] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanKanjiResponse | null>(null);
  const [history, setHistory] = useState<SavedScanRecord[]>([]);

  useEffect(() => {
    try {
      const raw = learning.getItem(HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setHistory(parsed as SavedScanRecord[]);
        }
      }
    } catch {
      // ignore
    }
    return () => {
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      void videoRef.current.play().catch(() => {
        // ignore autoplay restriction
      });
    }
  }, [cameraActive]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    setScanError(null);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        "Browser ini tidak mendukung live viewfinder. Gunakan tombol 'Ambil Foto / Pilih Gambar' di bawah."
      );
      return;
    }

    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setPreviewUrl(null);
      setResult(null);
    } catch {
      setCameraError(
        "Izin kamera ditolak atau kamera tidak tersedia. Anda tetap bisa memakai tombol 'Ambil Foto / Pilih Gambar'."
      );
    }
  };

  const runScan = async (dataUrl: string) => {
    setScanning(true);
    setScanError(null);
    setResult(null);

    try {
      const res = await fetch("/api/scan-kanji", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: dataUrl,
          mimeType: "image/jpeg",
          focusHint: focusHint.trim() || undefined,
        }),
      });
      const data = (await res.json()) as ScanKanjiResponse & { error?: string };
      if (!res.ok || data.error) {
        setScanError(data.error || "Gagal memindai Kanji dari gambar.");
        return;
      }

      setResult(data);

      // Simpan ringkasan riwayat lokal (tanpa base64 agar hemat storage)
      const entry: SavedScanRecord = {
        id: `scan-${Date.now()}`,
        scannedAt: new Date().toLocaleString("id-ID", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }),
        detected_ja: data.detected_ja,
        reading_hiragana: data.reading_hiragana,
        translation_id: data.translation_id,
        wordCount: data.words.length,
      };
      const nextHistory = [entry, ...history].slice(0, 10);
      setHistory(nextHistory);
      try {
        learning.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      } catch {
        // ignore
      }
    } catch {
      setScanError("Koneksi ke server AI Vision terganggu. Silakan coba lagi.");
    } finally {
      setScanning(false);
    }
  };

  const handleCaptureFromCamera = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || video.readyState < 2) {
      setScanError("Kamera masih memuat gambar. Tunggu 1 detik lalu tekan Scan lagi.");
      return;
    }

    const maxDim = 896;
    let width = video.videoWidth;
    let height = video.videoHeight;
    if (width > maxDim || height > maxDim) {
      if (width >= height) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.78);

    stopCamera();
    setPreviewUrl(dataUrl);
    void runScan(dataUrl);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    stopCamera();
    try {
      const { base64, previewUrl: url } = await compressImageFile(file);
      setPreviewUrl(url);
      void runScan(base64);
    } catch {
      setScanError("Gagal memproses file gambar. Pastikan format JPG/PNG/WebP.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#08665B] via-[#0e5a63] to-[#192741] p-5 text-white shadow-sm sm:p-7">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
          <Camera className="h-3.5 w-3.5 text-[#F6C48B]" />
          AI Vision OCR · Gemini Live + Curriculum RAG
        </div>
        <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Scan Kamera Kanji &amp; Teks Jepang
        </h1>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
          Arahkan kamera HP atau unggah foto rambu jalan, menu restoran, bungkus makanan, dokumen kerja,
          maupun buku bahasa Jepang. AI langsung membaca Kanji, menerjemahkan ke Bahasa Indonesia,
          membacakan pelafalan, dan memberikan <strong>penjelasan lanjutan tiap kata &amp; Kanji</strong>.
        </p>
      </section>

      {/* Camera / Upload Control Panel */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {!cameraActive ? (
              <button
                type="button"
                onClick={() => void startCamera()}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#08665B] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#065249]"
              >
                <Camera className="h-4 w-4" /> Buka Kamera Langsung
              </button>
            ) : (
              <button
                type="button"
                onClick={stopCamera}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#E77960] bg-[#E77960]/12 px-4 py-2.5 text-xs font-extrabold text-[#b8462c]"
              >
                <X className="h-4 w-4" /> Tutup Kamera
              </button>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#192741]/15 bg-[#FAF8F3] px-4 py-2.5 text-xs font-extrabold text-[#192741] transition hover:border-[#08665B]"
            >
              <ImagePlus className="h-4 w-4 text-[#08665B]" /> Ambil Foto HP / Pilih Gambar
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => void handleFileChange(e)}
              className="hidden"
            />
          </div>

          <input
            type="text"
            value={focusHint}
            onChange={(e) => setFocusHint(e.target.value)}
            placeholder="Opsional: fokus bagian mana? (mis. baris atas)"
            className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs text-[#192741] outline-none focus:border-[#08665B] sm:w-72"
          />
        </div>

        {cameraError && (
          <div className="mt-3 rounded-2xl border border-[#E77960]/35 bg-[#E77960]/10 p-3 text-xs font-medium text-[#9c321b]">
            {cameraError}
          </div>
        )}

        {/* Live Camera Viewfinder */}
        {cameraActive && (
          <div className="mt-4 space-y-3">
            <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border-2 border-[#08665B] bg-black">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="aspect-[4/3] w-full object-cover"
              />
              {/* Scanning Target Frame Overlay */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
                <div className="h-3/5 w-4/5 rounded-2xl border-2 border-dashed border-[#F6C48B]/90 shadow-[0_0_0_9999px_rgba(0,0,0,0.28)]" />
              </div>
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white">
                Posisikan Kanji di dalam kotak lalu tekan Scan
              </div>
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleCaptureFromCamera}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#08665B] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#065249]"
              >
                <Sparkles className="h-4 w-4 text-[#F6C48B]" /> Jepret &amp; Scan Kanji Sekarang
              </button>
            </div>
          </div>
        )}

        {/* Preview + Scanning Loader */}
        {previewUrl && !cameraActive && (
          <div className="mt-4 flex flex-col items-start gap-4 rounded-2xl bg-[#FAF8F3] p-4 sm:flex-row sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Foto Kanji yang dipindai"
              className="h-32 w-44 shrink-0 rounded-2xl border border-[#192741]/15 object-cover"
            />
            <div className="flex-1 space-y-2">
              {scanning ? (
                <div className="flex items-center gap-2 text-sm font-bold text-[#08665B]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  AI Sensei sedang membaca Kanji, menerjemahkan &amp; menyusun penjelasan lanjutan...
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void runScan(previewUrl)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Scan Ulang Gambar Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewUrl(null);
                      setResult(null);
                      setScanError(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#192741]"
                  >
                    Hapus Foto
                  </button>
                </div>
              )}
              {scanError && (
                <div className="rounded-xl border border-[#E77960]/40 bg-[#E77960]/12 p-2.5 text-xs font-semibold text-[#9c321b]">
                  {scanError}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* SCAN RESULT WORKSPACE */}
      {result && !scanning && (
        <div className="space-y-5">
          {/* 1. Detected Text & Translation Card */}
          <section className="rounded-3xl border border-[#08665B]/25 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                  <Sparkles className="h-3 w-3 text-[#E77960]" /> Hasil Bacaan Kanji &amp; Terjemahan
                </span>
                <h2 className="text-2xl font-extrabold text-[#192741] sm:text-3xl">
                  {result.detected_ja}
                </h2>
                {result.reading_hiragana && (
                  <div className="text-sm font-semibold text-[#08665B]">
                    {result.reading_hiragana}
                    {result.romaji && (
                      <span className="ml-2 text-xs font-normal text-[#192741]/60">
                        ({result.romaji})
                      </span>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => speakJa(result.detected_ja, 0.84)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
              >
                <Volume2 className="h-4 w-4" /> Dengarkan Pelafalan
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#FAF8F3] p-4">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#08665B]">
                  Terjemahan Bahasa Indonesia
                </div>
                <p className="mt-1.5 text-base font-bold leading-relaxed text-[#192741]">
                  {result.translation_id}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E77960]/25 bg-[#E77960]/8 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#b8462c]">
                  <Lightbulb className="h-3.5 w-3.5" /> Konteks &amp; Pemakaian Nyata di Jepang
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/90">
                  {result.context_note_id}
                </p>
              </div>
            </div>
          </section>

          {/* 2. Word-by-Word Deep Explanation + AI RAG */}
          {result.words.length > 0 && (
            <section className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-[#192741]">
                <BookOpen className="h-4 w-4 text-[#08665B]" />
                Penjelasan Lanjutan per Kata ({result.words.length} kata)
              </h3>
              <p className="mt-0.5 text-xs text-[#192741]/65">
                Klik tombol <strong>Jelaskan Versi Luas (AI + RAG)</strong> pada kata mana saja untuk mendalami nuansa, kolokasi, dan 3 contoh kalimat tambahan.
              </p>

              <div className="mt-4 space-y-3">
                {result.words.map((w, idx) => (
                  <div
                    key={`${w.word}-${idx}`}
                    className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xl font-extrabold text-[#192741]">{w.word}</span>
                          <span className="text-xs font-semibold text-[#192741]/70">
                            ({w.reading} · {w.romaji})
                          </span>
                          <span className="rounded-full bg-[#08665B] px-2 py-0.5 text-[10px] font-bold text-white">
                            {w.jlpt}
                          </span>
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                            {w.pos}
                          </span>
                        </div>
                        <div className="mt-1 text-sm font-bold text-[#08665B]">{w.meaning_id}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(w.word, 0.85)}
                        className="shrink-0 rounded-xl bg-white p-2 text-[#08665B] shadow-xs hover:bg-[#08665B] hover:text-white"
                        title="Dengarkan kata"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#192741]/85">
                      {w.deep_explanation_id}
                    </p>

                    {w.example_ja && (
                      <div className="mt-2.5 flex items-start justify-between gap-2 rounded-xl bg-white p-3 text-xs">
                        <div>
                          <div className="font-bold text-[#192741]">{w.example_ja}</div>
                          {w.example_reading && (
                            <div className="text-[11px] text-[#192741]/60">{w.example_reading}</div>
                          )}
                          <div className="mt-0.5 font-semibold text-[#08665B]">{w.example_id}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakJa(w.example_ja, 0.88)}
                          className="shrink-0 rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    <AiDeepExplainPanel
                      compact
                      itemKind="vocab"
                      itemKey={`scan-${w.word}-${idx}`}
                      title={w.word}
                      reading={w.reading}
                      meaningId={w.meaning_id}
                      jlptLevel={parseJlptNum(w.jlpt)}
                      extra={`Hasil scan kamera dari teks "${result.detected_ja}". Kelas kata: ${w.pos}`}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 3. Individual Kanji Breakdown */}
          {result.kanji_breakdown.length > 0 && (
            <section className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
              <h3 className="text-base font-extrabold text-[#192741]">
                Bedah Huruf Kanji Satuan ({result.kanji_breakdown.length} huruf)
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {result.kanji_breakdown.map((k, idx) => (
                  <div
                    key={`${k.character}-${idx}`}
                    className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl font-extrabold text-[#192741] shadow-xs">
                        {k.character}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-[#08665B]">{k.meaning_id}</div>
                        <div className="mt-0.5 text-[11px] text-[#192741]/70">
                          <strong>On:</strong> {k.onyomi || "—"}
                        </div>
                        <div className="text-[11px] text-[#192741]/70">
                          <strong>Kun:</strong> {k.kunyomi || "—"}
                        </div>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#192741]/85">
                      {k.mnemonic_id}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. Curriculum RAG Cross-Reference */}
          {result.rag_sources.length > 0 && (
            <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#08665B]">
                <Database className="h-3.5 w-3.5" /> Rujukan Database Kurikulum N5–N1 (RAG)
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.rag_sources.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-xl border border-[#08665B]/20 bg-[#FAF8F3] px-2.5 py-1 text-[11px] text-[#192741]"
                  >
                    <strong className="text-[#08665B]">N{s.jlpt_level}</strong> {s.title} —{" "}
                    {s.summary_id}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Recent Scan History */}
      {history.length > 0 && (
        <section className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
            <History className="h-4 w-4 text-[#08665B]" /> Riwayat Scan Terakhir ({history.length})
          </h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {history.map((h) => (
              <div
                key={h.id}
                className="flex items-start justify-between gap-2 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold text-[#192741]/55">{h.scannedAt}</div>
                  <div className="mt-0.5 truncate text-sm font-extrabold text-[#192741]">
                    {h.detected_ja}
                  </div>
                  <div className="truncate text-[11px] text-[#192741]/65">{h.reading_hiragana}</div>
                  <div className="mt-0.5 truncate font-semibold text-[#08665B]">
                    {h.translation_id}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJa(h.detected_ja, 0.85)}
                  className="shrink-0 rounded-lg bg-white p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Putar suara"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
