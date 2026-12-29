export function normalizeSpeech(text:string) {
  return text.normalize("NFKC").replace(/[\s\p{P}]/gu,"")
    .replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
}

export function speechFeedback(target:string, heard:string) {
  const expected=normalizeSpeech(target), actual=normalizeSpeech(heard);
  if(!actual) return "Suara belum terbaca. Coba lagi di tempat yang lebih tenang.";
  if(expected===actual) return "Semua kata terbaca sesuai contoh. Coba ulangi dengan tempo alami.";
  let i=0;
  while(i<expected.length && expected[i]===actual[i]) i++;
  if(i===expected.length) return "Ada tambahan setelah akhir kalimat. Ulangi sampai kata terakhir saja.";
  return "Mulai berbeda di sekitar 「"+expected.slice(Math.max(0,i-2),i+6)+"」. Dengarkan bagian itu dengan tempo lambat.";
}
