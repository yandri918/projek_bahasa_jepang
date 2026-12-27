// Only trust the labelled counter and a consistent empty-state message.
export function readScheduleCount(html: string): number | null {
  const counter = html.match(/<h3\b[^>]*>\s*(\d{1,5})\s*<\/h3>\s*<span\b[^>]*>\s*Jadwal Seleksi Aktif\s*<\/span>/i);
  if (!counter) return null;
  const count = Number(counter[1]);
  const empty = /Belum Ada Jadwal Rekrutmen Aktif/i.test(html);
  return (count === 0) === empty ? count : null;
}
