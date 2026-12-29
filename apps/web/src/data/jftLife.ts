import type { JftQuestion, JftSectionId } from "./jftBasicData";
import type { Skill } from "./jftCompetencies";
import life from "./jftLife.json";
const {words,dialogs,audio,texts}=life;

type Ask = [string,string,Skill];
const bank:JftQuestion[] = [];
export const lifeSkills:Record<string,Skill> = {};

function add(section:JftSectionId,i:number,side:number,situation:string,context:string,
  [promptJa,promptId,skill]:Ask,correctAnswer:string,alternatives:string[],explanationId:string,distractorNote:string){
  const stimulusId = "jft-life-"+section+"-"+(i+1);
  const id=stimulusId+"-"+(side+1);
  const options=Array.from(new Set(alternatives.filter(x=>x && x!==correctAnswer))).slice(0,2);
  if(options.length!==2) throw new Error("Missing JFT alternatives: "+id);
  options.splice((i*7+Math.floor(i/5)+side+section.length)%3,0,correctAnswer);
  lifeSkills[id]=skill;
  bank.push({id,section,situation,stimulusId,promptId,promptJa,correctAnswer,options,explanationId,distractorNote,
    ...(section==="choukai"?{audioScriptJa:context}:{contextJa:context})});
}

const listening:Ask[][]=[
  [["何時ですか。","Pukul berapa waktu yang dimaksud?","time"],["場所はどこですか。","Di mana lokasi yang dimaksud?","place"]],
  [["何が必要ですか。","Apa yang akhirnya diminta?","detail"],["いくつ必要ですか。","Berapa jumlah yang diminta?","number"]],
  [["何曜日ですか。","Hari apa yang dimaksud?","time"],["場所はどこですか。","Di mana lokasinya?","place"]],
  [["何を選びましたか。","Apa pilihan akhirnya?","detail"],["どうしてですか。","Apa alasan pilihan tersebut?","reason"]],
  [["先に何をしますか。","Apa yang dilakukan lebih dahulu?","instruction"],["次に何をしますか。","Apa yang dilakukan sesudahnya?","instruction"]],
];
const reading:Ask[][]=[
  [["いくら払いますか。","Berapa yang perlu dibayar?","number"],["自分で用意するものはどれですか。","Apa yang harus disiapkan sendiri?","instruction"]],
  [["休みは何曜日ですか。","Hari apa tempat ini tutup?","time"],["営業している平日は何時に閉まりますか。","Pukul berapa tempat ini tutup pada hari kerja saat beroperasi?","time"]],
  [["新しい場所はどこですか。","Di mana lokasi barunya?","place"],["担当者は誰ですか。","Siapa penanggung jawabnya?","detail"]],
  [["いつまでに申し込みますか。","Kapan batas akhir mendaftar?","time"],["どうやって申し込みますか。","Bagaimana cara mendaftar?","instruction"]],
  [["誰へのメモですか。","Pesan ini untuk siapa?","detail"],["メモを読んだ人は何をしますか。","Apa tugas penerima pesan?","instruction"]],
];

// Separate the two uses of every stimulus by 50 items within each section.
for (const side of [0,1]) {
  words.forEach(([kanji,kana,meaning,line],i)=>{
    const alternatives=[1,3].map(n=>words[i-i%5+(i+n)%5][side]);
    add("moji_goi",i,side,"Kosakata dalam kalimat",line.replace("【】","【"+(side?kanji:kana)+"】"),
      side?["【　】の言葉はどう読みますか。","Bagaimana bacaan kata dalam kurung?","reading"]:
      ["【　】の言葉を漢字でどう書きますか。","Bagaimana penulisan kanji kata dalam kurung?","writing"],
      side?kana:kanji,alternatives,kanji+"（"+kana+"）berarti "+meaning+".",
      "Perhatikan perbedaan dengan "+alternatives.map((w,j)=>w+" ("+words[i-i%5+(i+[1,3][j])%5][2]+")").join(" dan ")+".");
  });
  dialogs.forEach(([title,a,b,reason],i)=>{
    const alternatives=[1,2].map(n=>dialogs[i-i%5+(i+n)%5][side?1:2]);
    add("kaiwa",i,side,title,side?"Ａ：（　）\nＢ："+b:"Ａ："+a+"\nＢ：（　）",
      side?["Ａは何と言いましたか。","Apa yang diucapkan A sebelum jawaban B?","question"]:
      ["Ｂは何と答えますか。","Respons B mana yang paling sesuai?","reply"],
      side?a:b,alternatives,reason+". Dialog lengkap: "+a+" → "+b,
      "Cocokkan fungsi ungkapan dengan situasi "+title.toLowerCase()+", bukan hanya kata terakhir.");
  });
  audio.forEach(([title,script,...fields],i)=>{
    const group=Math.floor(i/10);
    const answer=fields[side*2];
    const wrong=fields[side*2+1];
    const prompt:Ask=[...listening[group][side]];
    if(i<10 && !side){
      const timePrompts=[
        ["駅で何時に会いますか。","Pukul berapa bertemu di stasiun?"],
        ["集合は何時ですか。","Kapan harus berkumpul?"],
        ["変更後の授業は何時からですか。","Kapan kelas dimulai setelah perubahan?"],
        ["朝礼は何時ですか。","Kapan pengarahan pagi?"],
        ["何時にもう一度来てほしいですか。","Jam berapa kurir diminta kembali?"],
        ["今日のレッスンは何時からですか。","Jam berapa les hari ini dimulai?"],
        ["走る前に何時に集まりますか。","Kapan berkumpul sebelum berlari?"],
        ["何時に受付に行きますか。","Kapan harus tiba di resepsionis?"],
        ["何時に会場に入れますか。","Jam berapa pintu tempat acara dibuka?"],
        ["何時に車を待ちますか。","Pukul berapa harus menunggu jemputan?"],
      ];
      [prompt[0],prompt[1]]=timePrompts[i];
    }
    if(i===20) {prompt[0]=side?"びんをどこに出しますか。":"びんを何曜日に出しますか。";prompt[1]=side?"Di mana botol diletakkan?":"Hari apa botol dibuang?";}
    const other=audio.slice(group*10,group*10+10).map(r=>r[2+side*2]);
    const countAlternatives=["三パック","三十個","五本","二冊","三つ","八つ","四つ","七本","二袋","六組"];
    const clues=["Perhatikan jam yang diminta dan tujuan akhir.","Cocokkan bilangan dengan benda yang diminta.",
      "Bedakan rencana akhir dari hari atau tempat yang dibatalkan.","Kata ので dan から menghubungkan alasan dengan keputusan.",
      "前に berarti sebelum, sedangkan 後で dan てから menandai tindakan berikutnya."];
    add("choukai",i,side,title,script,prompt,answer,[wrong,...(group===1 && side?[countAlternatives[i-10]]:[]),...other.slice(i%10+1),...other],
      "Jawaban 「"+answer+"」. Simak kembali bagian ini: "+script,clues[group]+" Pilihan 「"+wrong+"」 tidak menjawab pertanyaan ini.");
  });
  texts.forEach(([title,line,first,second],i)=>{
    const group=Math.floor(i/10);
    const answer=side?second:first;
    const alternatives=texts.slice(group*10,group*10+10).map(r=>r[2+side]);
    const tips=[
      ["Cari nominal sebelum 円 atau kata 料金.","貸します berarti dipinjamkan, sedangkan 持参 berarti membawa sendiri."],
      ["休館 atau 定休日 menunjukkan hari tutup.","平日 berarti hari kerja. Bedakan jam tutup dari jam terakhir penerimaan."],
      ["Perhatikan tujuan setelah から atau ではなく.","Nama setelah 担当 menunjukkan penanggung jawab."],
      ["まで menandai tenggat, bukan tanggal kegiatan.","Cari cara mengirim formulir atau menyampaikan permohonan."],
      ["へ setelah nama menunjukkan penerima, nama di akhir adalah pengirim.","Bedakan tindakan yang telah dilakukan pengirim dari permintaan kepada penerima."],
    ];
    add("dokkai",i,side,title,line,reading[group][side],answer,[...alternatives.slice(i%10+1),...alternatives],
      "Jawaban 「"+answer+"」. "+tips[group][side],"Baca kembali petunjuk pada teks: "+line);
  });
}
export const JFT_LIFE = bank;
