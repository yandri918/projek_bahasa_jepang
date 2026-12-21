export interface KkVocabOption {
  id: string;
  ja: string;
}

export const KK_GENDER_OPTIONS: KkVocabOption[] = [
  { id: "Laki-laki", ja: "男性" },
  { id: "Perempuan", ja: "女性" },
];

export const KK_RELIGION_OPTIONS: KkVocabOption[] = [
  { id: "Islam", ja: "イスラム教" },
  { id: "Kristen", ja: "キリスト教" },
  { id: "Katolik", ja: "カトリック" },
  { id: "Hindu", ja: "ヒンドゥー教" },
  { id: "Buddha", ja: "仏教" },
  { id: "Konghucu", ja: "儒教" },
];

export const KK_EDUCATION_OPTIONS: KkVocabOption[] = [
  { id: "Tidak / Belum Sekolah", ja: "学歴なし" },
  { id: "Belum Tamat SD", ja: "小学校未卒" },
  { id: "Tamat SD / Sederajat", ja: "小学校卒業" },
  { id: "SLTP / Sederajat", ja: "中学校卒業" },
  { id: "SLTA / Sederajat", ja: "高校卒業" },
  { id: "Diploma I / II", ja: "短大" },
  { id: "Akademi / Diploma III / Sarjana Muda", ja: "専門学校" },
  { id: "Diploma IV / Strata I", ja: "大学" },
  { id: "Strata II", ja: "大学院" },
  { id: "Strata III", ja: "博士課程" },
];

export const KK_MARITAL_OPTIONS: KkVocabOption[] = [
  { id: "Belum Kawin", ja: "未婚" },
  { id: "Kawin", ja: "既婚" },
  { id: "Cerai Hidup", ja: "離婚" },
  { id: "Cerai Mati", ja: "死別" },
];

export const KK_RELATION_OPTIONS: KkVocabOption[] = [
  { id: "Kepala Keluarga", ja: "家長" },
  { id: "Suami", ja: "夫" },
  { id: "Istri", ja: "妻" },
  { id: "Anak", ja: "子" },
  { id: "Menantu", ja: "義理の子" },
  { id: "Cucu", ja: "孫" },
  { id: "Orangtua", ja: "両親" },
  { id: "Mertua", ja: "義理の親" },
  { id: "Famili Lain", ja: "他の家族" },
  { id: "Pembantu", ja: "使用人" },
  { id: "Lainnya", ja: "その他" },
];

export const KK_OCCUPATION_OPTIONS: KkVocabOption[] = [
  { id: "Belum / Tidak Bekerja", ja: "未就労" },
  { id: "Mengurus Rumah Tangga", ja: "家事" },
  { id: "Pelajar / Mahasiswa", ja: "学生" },
  { id: "Pensiunan", ja: "定年" },
  { id: "Pegawai Negeri Sipil", ja: "公務員" },
  { id: "TNI", ja: "軍人" },
  { id: "Petani / Pekebun", ja: "農家" },
  { id: "Peternak", ja: "畜産" },
  { id: "Karyawan Swasta", ja: "会社員" },
  { id: "Buruh Harian Lepas", ja: "アルバイト" },
  { id: "Buruh Tani / Perkebunan", ja: "農民" },
  { id: "Pembantu Rumah Tangga", ja: "家事手伝い" },
  { id: "Tukang Cukur", ja: "理容師" },
  { id: "Tukang Listrik", ja: "電気技師" },
  { id: "Tukang Batu", ja: "石工" },
  { id: "Tukang Kayu", ja: "大工" },
  { id: "Wartawan", ja: "記者" },
  { id: "Ustadz / Mubaligh", ja: "牧師" },
  { id: "Guru", ja: "教師" },
  { id: "Sopir", ja: "運転手" },
  { id: "Pedagang", ja: "商人" },
  { id: "Perangkat Desa", ja: "役人" },
  { id: "Kepala Desa", ja: "村長" },
  { id: "Wiraswasta", ja: "自営業" },
];

export const KK_NATIONALITY_OPTIONS: KkVocabOption[] = [
  { id: "WNI", ja: "インドネシア" },
  { id: "WNA", ja: "外国籍" },
];
