import type { VocabEntry, FsrsCardState } from "@/types/learning";

const examples: Record<string,[string,string,string]> = {
  "フォーク":["フォークで食べます。","フォークで たべます。","Saya makan dengan garpu."],
  "いい / よい":["今日はいい天気です。","きょうは いい てんきです。","Cuaca hari ini bagus."],
  "どう":["日本の生活はどうですか。","にほんの せいかつは どうですか。","Bagaimana kehidupan di Jepang?"],
  "朝御飯":["朝御飯を食べましたか。","あさごはんを たべましたか。","Sudah sarapan?"],
  "いいえ":["いいえ、学生ではありません。","いいえ、がくせいでは ありません。","Bukan, saya bukan pelajar."],
  "どれ":["あなたの傘はどれですか。","あなたの かさは どれですか。","Yang mana payungmu?"],
  "パン":["朝はパンを食べます。","あさは パンを たべます。","Saya makan roti di pagi hari."],
  "その":["その本を見せてください。","その ほんを みせてください。","Tolong tunjukkan buku itu."],
  "ここ":["ここに座ってもいいですか。","ここに すわっても いいですか。","Bolehkah saya duduk di sini?"],
  "鍵":["鍵をなくしました。","かぎを なくしました。","Saya kehilangan kunci."],
  "椅子":["椅子の下に猫がいます。","いすの したに ねこが います。","Ada kucing di bawah kursi."],
  "美味しい":["このパンは美味しいです。","この パンは おいしいです。","Roti ini enak."],
  "顔":["毎朝、顔を洗います。","まいあさ、かおを あらいます。","Saya mencuci muka setiap pagi."],
  "面白い":["この映画は面白いです。","この えいがは おもしろいです。","Film ini menarik."],
  "明後日":["明後日、友達に会います。","あさって、ともだちに あいます。","Lusa saya akan bertemu teman."],
  "あれ":["あれは何ですか。","あれは なんですか。","Apa itu di sana?"],
};

export function withContext(v:VocabEntry):VocabEntry {
  const ex=examples[v.word];
  return v.example_ja || !ex ? v : {...v,example_ja:ex[0],example_reading:ex[1],example_id:ex[2]};
}

export function reviewQueue(words:VocabEntry[],cards:Record<string,FsrsCardState>,now:number){
  const due:VocabEntry[]=[], fresh:VocabEntry[]=[];
  for(const v of words){
    const c=cards[v.external_id];
    if(!c?.reps) fresh.push(v);
    else if(Date.parse(c.due_at)<=now) due.push(v);
  }
  due.sort((a,b)=>Date.parse(cards[a.external_id].due_at)-Date.parse(cards[b.external_id].due_at));
  return [...due,...fresh];
}
