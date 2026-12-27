export const drills = {
  kraepelin: "Kraepelin",
  pauli: "Pauli",
  series: "Deret angka",
  visual: "Logika gambar",
  focus: "Ketelitian",
  work: "Situasi kerja",
  reflection: "Refleksi kepribadian",
};
export type Drill = keyof typeof drills;
export type QuestionDrill = Exclude<Drill, "kraepelin" | "pauli">;
export type Problem = {
  prompt: string;
  pattern?: number[];
  options: string[];
  correct: string | null;
  reason: string;
};

function shuffle<T>(items: T[]) {
  const result = [...items];
  for (let i=result.length-1; i>0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

const scenarios: [string,string,string,string,string][] = [
  ["Anda tidak yakin apakah batas waktu pekerjaan pukul 13.00 atau 15.00. Apa langkah pertama Anda?","Konfirmasi jam kepada pemberi tugas.","Tunggu sampai pukul 15.00.","Pilih jam yang disebut teman kemarin.","Konfirmasi langsung mencegah salah jadwal. Ulangi jam yang Anda dengar."],
  ["Anda menemukan selisih jumlah barang saat serah terima. Apa yang Anda lakukan?","Hitung ulang bersama dan laporkan perbedaannya.","Ubah catatan agar sesuai perkiraan.","Biarkan giliran berikutnya mencarinya.","Pemeriksaan bersama membantu tim mencatat fakta dan menelusuri penyebabnya."],
  ["Dua pembimbing memberi tugas berbeda yang sama-sama mendesak.","Sampaikan benturan jadwal dan minta urutan prioritas.","Kerjakan yang termudah tanpa memberi tahu.","Janji keduanya selesai walau waktunya kurang.","Pastikan prioritas disepakati agar kedua pembimbing tahu rencana kerja."],
  ["Anda akan terlambat karena kereta berhenti. Apa tindakan paling membantu tim?","Segera kabari atasan dan berikan perkiraan waktu tiba bila diketahui.","Jelaskan setelah sampai.","Minta teman mencatat Anda sudah hadir.","Kabar awal membantu tim mengatur pengganti. Hindari menjanjikan jam tiba yang belum pasti."],
  ["Anda keliru memberi label pada satu kotak. Apa langkah pertama?","Tandai kotak terkait dan segera laporkan kekeliruan.","Tunggu sampai ada keluhan.","Ganti semua label tanpa mengecek isinya.","Identifikasi barang yang terdampak dan koordinasikan perbaikan dengan penanggung jawab."],
  ["Rekan baru belum memahami jadwal piket asrama.","Tunjukkan jadwal dan cek bersama gilirannya.","Ambil alih semua tugasnya tanpa penjelasan.","Kritik dia di grup.","Penjelasan langsung membantu rekan memahami pembagian tanggung jawab."],
  ["Pembimbing memberi koreksi yang belum jelas bagi Anda.","Ulangi bagian yang dipahami dan minta contoh.","Angguk dan lanjutkan cara lama.","Abaikan sampai evaluasi berikutnya.","Menegaskan kembali instruksi membantu mengecek pemahaman."],
  ["Anda belum menyelesaikan bagian tugas saat giliran kerja berakhir.","Catat progres, kendala dan tindak lanjut untuk petugas berikutnya.","Sampaikan hanya bahwa tugas belum selesai.","Tinggalkan tanpa catatan.","Serah terima yang rinci memudahkan tim melanjutkan pekerjaan dengan tepat."],
];

const reflections = [
  ["Saat belajar tugas baru, saya lebih nyaman…","Melihat contoh dahulu","Membaca langkah tertulis dahulu","Kapan Anda perlu menggabungkan kedua cara tersebut?"],
  ["Saat rapat kelompok, saya biasanya…","Mengemukakan ide sejak awal","Mendengar orang lain sebelum berbicara","Apa yang membantu Anda memberi kesempatan kepada semua anggota?"],
  ["Ketika memulai hari, saya cenderung…","Membuat jadwal rinci","Menetapkan prioritas utama lalu menyesuaikan","Ceritakan cara Anda merespons perubahan mendadak."],
  ["Ketika menerima masukan, saya lebih suka…","Membahasnya langsung","Mencatatnya lalu berpikir sejenak","Bagaimana Anda memastikan masukan benar-benar diterapkan?"],
  ["Saat menemui masalah baru, saya biasanya…","Membahasnya dengan rekan","Menelaah informasi yang tersedia dahulu","Kapan Anda tahu bahwa Anda perlu meminta bantuan?"],
  ["Untuk meninjau hasil kerja, saya lebih suka…","Menggunakan daftar pemeriksaan","Membandingkan dengan contoh yang benar","Sebutkan satu kejadian saat cara Anda membantu menemukan kesalahan."],
];

function numberItem(i:number, start:number, step:number): Problem {
  const kind = i%4;
  const values = [start];
  for (let j=0;j<5;j++) {
    const delta = [step,step+j,j%2===0 ? step : step+3,step-1][kind];
    const previous = values[j];
    values.push(kind===3 ? previous*2 : previous+delta);
  }
  const n = values.pop()!;
  const rule = ["Selalu tambah "+step+".","Mulai dengan +"+step+", lalu tambah selisihnya satu setiap langkah.",
    "Tambahkan "+step+" dan "+(step+3)+" secara bergantian.","Kalikan dua setiap langkah."][kind];
  return {
    prompt:values.join("  ·  ")+"  ·  ?",
    options:shuffle([n,n-1,n+2,n+5].map(String)),
    correct:String(n),reason:rule+" Angka berikutnya adalah "+n+".",
  };
}

export const directions = ["atas","kanan atas","kanan","kanan bawah","bawah","kiri bawah","kiri","kiri atas"];
function visualItem(i:number, start:number): Problem {
  const step = [1,-1,2,-2,3][i%5];
  const pattern = Array.from({length:5},(_,j)=>(start+j*step+32)%8);
  const n = pattern.pop()!;
  return {
    prompt:"Ke arah mana panah berikutnya menunjuk?", pattern,
    options:shuffle([n,(n+1)%8,(n+4)%8,(n+7)%8].map(String)),
    correct:String(n),
    reason:"Setiap langkah berputar "+Math.abs(step*45)+"° "+(step>0?"searah":"berlawanan arah")+" jarum jam. Berikutnya ke "+directions[n]+".",
  };
}

function focusItem(seed:number): Problem {
  const code = String(seed).padStart(6,"0");
  const changes = shuffle([0,1,2,3,4,5]).slice(0,3);
  const others = changes.map(i => code.slice(0,i)+((Number(code[i])+1)%10)+code.slice(i+1));
  return {prompt:"Cari kode yang sama persis dengan "+code+".",options:shuffle([code,...others]),correct:code,
    reason:"Kode acuan adalah "+code+". Periksa tiap pasang digit dari kiri ke kanan."};
}

export function practiceSet(type: QuestionDrill): Problem[] {
  if(type==="work") return shuffle(scenarios).map(([prompt,correct,b,c,reason]) =>
    ({prompt,correct,options:shuffle([correct,b,c]),reason}));
  if(type==="reflection") return shuffle(reflections).map(([prompt,a,b,reason]) =>
    ({prompt,correct:null,options:[a,b],reason}));
  const starts = shuffle(Array.from({length:20},(_,i)=>i+2));
  const seed = Math.floor(Math.random()*1_000_000);
  return Array.from({length:10},(_,i)=>{
    if(type==="series") return numberItem(i,starts[i],2+Math.floor(Math.random()*7));
    if(type==="focus") return focusItem((seed+7919*i)%1_000_000);
    return visualItem(i,(seed+i)%8);
  });
}

export const roundSeconds = 15;
export const rounds = 6;
export const roundAt = (elapsedMs:number) => Math.min(rounds, Math.floor(Math.max(0,elapsedMs)/(roundSeconds*1000)));
export type Round = { attempted:number; correct:number };
export function newRounds():Round[] {
  return Array.from({length:rounds},()=>({attempted:0,correct:0}));
}
export function addDigit(a:number,b:number) { return (a+b)%10; }
export function summarize(results:Round[]) {
  const attempts = results.map(r=>r.attempted);
  const attempted = attempts.reduce((a,b)=>a+b,0);
  const correct = results.reduce((a,b)=>a+b.correct,0);
  return {
    attempted, correct,
    accuracy:attempted ? Math.round(correct*100/attempted) : null,
    speed:Math.round(attempted*60/(results.length*roundSeconds)),
    spread:Math.max(...attempts)-Math.min(...attempts),
  };
}
