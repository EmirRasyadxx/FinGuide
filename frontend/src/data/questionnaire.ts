export interface Question {
  text: string
  options: string[]
}

export const questions: Question[] = [
  {
    text: 'Apa tujuan utama Anda dalam berinvestasi?',
    options: [
      'Keamanan modal utama, saya tidak ingin uang saya berkurang sama sekali.',
      'Pertumbuhan yang stabil dan jangka panjang dengan fluktuasi nilai yang wajar.',
      'Mengejar keuntungan sebesar-besarnya dalam waktu cepat, meskipun risikonya tinggi.',
    ],
  },
  {
    text: 'Berapa lama jangka waktu yang Anda rencanakan sebelum mencairkan dana tersebut?',
    options: [
      'Kurang dari 1 tahun (Jangka pendek).',
      'Antara 1 hingga 5 tahun (Jangka menengah).',
      'Lebih dari 5 tahun (Jangka panjang).',
    ],
  },
  {
    text: 'Jika nilai investasi Anda tiba-tiba turun sebesar 20% dalam sebulan karena kondisi pasar, apa tindakan yang akan Anda ambil?',
    options: [
      'Panik dan langsung mencairkan seluruh sisa dana untuk menghindari kerugian lebih lanjut.',
      'Tetap tenang, memantau situasi, dan menunggu hingga pasar kembali pulih.',
      'Melihatnya sebagai peluang dan langsung membeli lebih banyak aset di harga murah.',
    ],
  },
  {
    text: 'Bagaimana Anda menilai tingkat pemahaman Anda mengenai instrumen keuangan atau pasar modal?',
    options: [
      'Sangat awam, saya hanya familier dengan tabungan konvensional atau deposito.',
      'Cukup paham, saya mengerti konsep dasar hubungan antara risiko dan keuntungan (risk and return).',
      'Sangat paham, saya aktif mengikuti pergerakan pasar dan mengerti cara analisis aset.',
    ],
  },
  {
    text: 'Bagaimana Anda mendeskripsikan sumber pendapatan utama Anda saat ini?',
    options: [
      'Sangat stabil dan pasti (misalnya: gaji bulanan tetap, hasil sewa properti yang aman).',
      'Cukup stabil, namun terkadang ada fluktuasi (misalnya: pekerja lepas dengan kontrak panjang, pemilik bisnis kecil).',
      'Kurang stabil atau tidak menentu (misalnya: komisi berbasis target, bisnis musiman, atau pendapatan tidak tetap).',
    ],
  },
  {
    text: 'Seberapa besar ketergantungan Anda atau keluarga terhadap dana yang akan diinvestasikan ini untuk kebutuhan sehari-hari?',
    options: [
      'Sangat bergantung, dana ini mungkin perlu dicairkan sewaktu-waktu jika ada kebutuhan mendesak.',
      'Ketergantungan menengah, sebagian kecil dana mungkin dibutuhkan dalam beberapa tahun ke depan.',
      'Sama sekali tidak bergantung, ini adalah "uang dingin" yang khusus dialokasikan untuk masa depan.',
    ],
  },
  {
    text: 'Ketika mendengar kata "Investasi", hal apa yang pertama kali terlintas di pikiran Anda?',
    options: [
      'Kerugian atau risiko kehilangan uang yang sudah dikumpulkan susah payah.',
      'Keseimbangan antara mengamankan uang dari inflasi dan mendapatkan sedikit keuntungan.',
      'Peluang besar untuk melipatgandakan kekayaan dan mencapai kebebasan finansial.',
    ],
  },
  {
    text: 'Dari skenario portofolio berikut, mana yang paling membuat Anda merasa nyaman untuk berinvestasi?',
    options: [
      'Portofolio A: Potensi keuntungan kecil (3–5% per tahun), tetapi hampir tidak pernah mengalami penurunan modal.',
      'Portofolio B: Potensi keuntungan sedang (8–12% per tahun), dengan risiko penurunan nilai yang wajar dan jarang terjadi.',
      'Portofolio C: Potensi keuntungan sangat besar (di atas 20% per tahun), namun nilai aset bisa anjlok hingga setengahnya sewaktu-waktu.',
    ],
  },
]
