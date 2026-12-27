import { expect, it } from "vitest";
import { readScheduleCount } from "@/lib/imJapanSchedule";

const counter = (n:number) => '<h3 class="total">'+n+'</h3>\n<span>Jadwal Seleksi Aktif</span>';
const empty = "<h5>Belum Ada Jadwal Rekrutmen Aktif</h5>";

it("uses the labelled number, not a participant count", () => {
  expect(readScheduleCount("<h3>985</h3><span>Peserta</span>"+counter(3))).toBe(3);
  expect(readScheduleCount(counter(0)+empty)).toBe(0);
});

it("treats broken or inconsistent announcements as unknown", () => {
  expect(readScheduleCount("Maintenance")).toBeNull();
  expect(readScheduleCount(counter(0))).toBeNull();
  expect(readScheduleCount(counter(2)+empty)).toBeNull();
});
