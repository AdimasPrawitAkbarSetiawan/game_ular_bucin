import { SpecialType } from '../types/game';

export interface SpecialMeta {
  type: SpecialType;
  title: string;
  shortLabel: string;
  emoji: string;
  description: string;
  colorClass: string;
}

export const SPECIAL_META: Record<SpecialType, SpecialMeta> = {
  LOVE_BONUS: {
    type: 'LOVE_BONUS',
    title: 'LOVE BONUS ✨',
    shortLabel: '+3 Maju',
    emoji: '🚀',
    description: 'Yeay! Cinta kalian lagi beruntung — kamu dapat bonus maju 3 kotak!',
    colorClass: 'from-amber-400 to-rose-400',
  },
  DOUBLE_DARE: {
    type: 'DOUBLE_DARE',
    title: 'DOUBLE DARE 🔥',
    shortLabel: '2x Dare',
    emoji: '⚡',
    description: 'Waktunya tantangan ganda! Kamu harus menyelesaikan 2 tantangan Dare berturut-turut!',
    colorClass: 'from-pink-500 to-rose-600',
  },
  LOVE_TRAP: {
    type: 'LOVE_TRAP',
    title: 'LOVE TRAP 💔',
    shortLabel: '-2 Mundur',
    emoji: '🕸️',
    description: 'Ups! Kena jebakan rindu — pionmu mundur 2 kotak ya, tetap semangat!',
    colorClass: 'from-rose-500 to-purple-500',
  },
  SWITCH_TURN: {
    type: 'SWITCH_TURN',
    title: 'SWITCH TURN 🔄',
    shortLabel: 'Ganti Giliran',
    emoji: '🔀',
    description: 'Bebas tantangan kali ini! Giliran langsung diserahkan ke pasanganmu untuk melempar dadu.',
    colorClass: 'from-sky-400 to-indigo-500',
  },
  COUPLE_CHALLENGE: {
    type: 'COUPLE_CHALLENGE',
    title: 'COUPLE CHALLENGE 💑',
    shortLabel: 'Tantangan Berdua',
    emoji: '💞',
    description: 'Saatnya kompak! Kalian berdua harus menyelesaikan satu tantangan seru bersama-sama!',
    colorClass: 'from-fuchsia-500 to-pink-500',
  },
  SECRET_BOX: {
    type: 'SECRET_BOX',
    title: 'SECRET BOX 🎁',
    shortLabel: 'Kotak Rahasia',
    emoji: '🔐',
    description: 'Kotak rahasia terbuka! Jawab pertanyaan spesial yang lebih personal dan menyentuh hati.',
    colorClass: 'from-amber-500 to-orange-500',
  },
};

export interface SpecialPromptItem {
  id: string;
  text: string;
  category: string;
}

export const COUPLE_CHALLENGES: SpecialPromptItem[] = [
  {
    id: 'couple-01',
    category: 'Couple Challenge',
    text: 'Berpelukan bersama selama 20 detik sambil masing-masing membisikkan satu hal yang paling disyukuri hari ini!',
  },
  {
    id: 'couple-02',
    category: 'Couple Challenge',
    text: 'Adu kompak! Dalam hitungan 1-2-3, sebutkan bersamaan: makanan favorit untuk kencan kalian! Kalau sama, tos romantis!',
  },
  {
    id: 'couple-03',
    category: 'Couple Challenge',
    text: 'Bentuk simbol hati besar menggunakan tangan kalian berdua, lalu ambil foto selfie paling manis sekarang juga!',
  },
  {
    id: 'couple-04',
    category: 'Couple Challenge',
    text: 'Saling menatap mata selama 30 detik tanpa berkedip dan tanpa ketawa — siapa yang ketawa duluan wajib memeluk yang lain!',
  },
  {
    id: 'couple-05',
    category: 'Couple Challenge',
    text: 'Nyanyikan bareng satu reff lagu cinta favorit kalian dengan penuh penghayatan (boleh sambil goyang kecil!).',
  },
  {
    id: 'couple-06',
    category: 'Couple Challenge',
    text: 'Main sambung kalimat cerita romantis: bergantian ucapkan 1 kalimat sampai jadi cerita mini tentang masa depan kalian!',
  },
  {
    id: 'couple-07',
    category: 'Couple Challenge',
    text: 'Saling bergantian memuji 3 hal tentang satu sama lain tanpa boleh mengulang pujian yang sama!',
  },
  {
    id: 'couple-08',
    category: 'Couple Challenge',
    text: 'Buat "yel-yel pasangan" singkat (3-5 detik) yang lucu dan kompak, lalu peragakan bareng-bareng!',
  },
  {
    id: 'couple-09',
    category: 'Couple Challenge',
    text: 'Main kuis telepati: dalam hitungan ketiga, tunjuk siapa yang lebih romantis, siapa yang lebih lucu, dan siapa yang lebih kangenan!',
  },
  {
    id: 'couple-10',
    category: 'Couple Challenge',
    text: 'Tulis satu rencana kencan impian di notes HP bersama-sama dan tentukan kapan kalian mau mewujudkannya!',
  },
  {
    id: 'couple-11',
    category: 'Couple Challenge',
    text: 'Saling pijat bahu bergantian selama masing-masing 20 detik sambil mengucapkan kata-kata penyemangat!',
  },
  {
    id: 'couple-12',
    category: 'Couple Challenge',
    text: 'Lakukan tos 5 gaya berbeda berturut-turut dan akhiri dengan genggaman tangan penuh sayang!',
  },
  {
    id: 'couple-13',
    category: 'Couple Challenge',
    text: 'Bergantian menyebutkan 3 kenangan terbaik kalian dari yang paling lucu sampai yang paling bikin haru.',
  },
  {
    id: 'couple-14',
    category: 'Couple Challenge',
    text: 'Buat pose foto bergaya poster film romantis selama 10 detik — makin dramatis makin seru!',
  },
  {
    id: 'couple-15',
    category: 'Couple Challenge',
    text: 'Coba tebak bersamaan: apa satu kata yang paling pas menggambarkan hubungan kalian? Hitung 1-2-3 lalu ucapkan serentak!',
  },
  {
    id: 'couple-16',
    category: 'Couple Challenge',
    text: 'Berikan janji kelingking (pinky promise) berdua untuk selalu meluangkan waktu quality time rutin tanpa gangguan HP!',
  },
];

export const SECRET_BOX_QUESTIONS: SpecialPromptItem[] = [
  {
    id: 'secret-01',
    category: 'Secret Box',
    text: 'Rahasia kecil apa yang pernah kamu sembunyikan dulu waktu kita baru dekat, tapi sekarang lucu kalau diceritakan?',
  },
  {
    id: 'secret-02',
    category: 'Secret Box',
    text: 'Kalau suatu saat kita sedang bertengkar hebat, kalimat ajaib apa yang paling ingin kamu dengar dariku supaya hati langsung adem?',
  },
  {
    id: 'secret-03',
    category: 'Secret Box',
    text: 'Apa satu momen diam-diam di mana kamu merasa "Wah, aku beruntung banget bisa ketemu orang ini"?',
  },
  {
    id: 'secret-04',
    category: 'Secret Box',
    text: 'Ada nggak hal kecil yang sebenarnya kamu pengen banget aku lakuin lebih sering, tapi kamu malu buat minta?',
  },
  {
    id: 'secret-05',
    category: 'Secret Box',
    text: 'Kalau kamu boleh menulis surat untuk diri kita berdua 10 tahun dari sekarang, pesan utama apa yang mau kamu titipkan?',
  },
  {
    id: 'secret-06',
    category: 'Secret Box',
    text: 'Jujur dari hati: ketakutan apa tentang dirimu sendiri yang paling ingin kamu yakini kalau aku tetap menerimamu apa adanya?',
  },
  {
    id: 'secret-07',
    category: 'Secret Box',
    text: 'Kapan terakhir kali kamu menahan air mata haru atau senyum bahagia sendirian gara-gara mikirin aku?',
  },
  {
    id: 'secret-08',
    category: 'Secret Box',
    text: 'Apa satu impian rahasia tentang rumah atau kehidupan masa depan kita yang belum pernah kamu ceritakan sedetailnya?',
  },
  {
    id: 'secret-09',
    category: 'Secret Box',
    text: 'Menurutmu, kebiasaan kecil apa dariku yang suatu hari nanti bakal paling kamu kangenin kalau aku lagi jauh?',
  },
  {
    id: 'secret-10',
    category: 'Secret Box',
    text: 'Kalau hari ini adalah hari pertama kita bertemu lagi tanpa ingatan sebelumnya, hal apa yang yakin bikin kamu tetap jatuh cinta padaku?',
  },
  {
    id: 'secret-11',
    category: 'Secret Box',
    text: 'Apa satu hal yang kamu harap nggak akan pernah berubah dari hubungan kita meskipun waktu terus berlalu?',
  },
  {
    id: 'secret-12',
    category: 'Secret Box',
    text: 'Pernah nggak kamu diam-diam bangga banget cerita tentang aku ke teman atau keluargamu? Waktu itu kamu cerita apa?',
  },
  {
    id: 'secret-13',
    category: 'Secret Box',
    text: 'Di antara semua hal yang kita lewati, momen mana yang paling mengubah cara pandangmu tentang cinta?',
  },
  {
    id: 'secret-14',
    category: 'Secret Box',
    text: 'Kalau malam ini semua permintaanmu bisa terkabul untuk hubungan kita, apa satu hal paling tulus yang kamu minta?',
  },
  {
    id: 'secret-15',
    category: 'Secret Box',
    text: 'Bagian mana dari caraku menyayangimu yang paling membuatmu merasa spesial dan tidak tergantikan?',
  },
  {
    id: 'secret-16',
    category: 'Secret Box',
    text: 'Ucapkan satu hal tulus yang mungkin jarang sempat kamu bilang di hari-hari sibuk kita.',
  },
];
