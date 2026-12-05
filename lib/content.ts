/**
 * MAWADDA landing page: every word on the page lives here (Bahasa Indonesia).
 * Edit copy, prices and links in this one file; the components only lay it out.
 *
 * TODO(client): replace STORE_LINKS with the real store listings once the apps are published.
 * TODO(client): replace CONTACT_EMAIL (.example stand-in) with the real support address.
 * TODO(client): set NEXT_PUBLIC_SITE_URL to the production domain (used for Open Graph and JSON-LD).
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const STORE_LINKS = {
  googlePlay: "https://play.google.com/store/apps", // TODO(client): the MAWADDA listing URL
  appStore: "https://www.apple.com/id/app-store/", // TODO(client): the MAWADDA listing URL
} as const;

export const CONTACT_EMAIL = "halo@mawadda.example"; // TODO(client): real address

export const brand = {
  name: "MAWADDA",
  arabic: "مودة",
  category: "Platform pencarian pasangan serius menuju pernikahan",
  tagline: "Bertemu dengan Adab, Mengenal dengan Niat, Menikah dengan Berkah.",
  secondary: "Menjembatani Dua Hati, Membangun Rumah Tangga yang Harmonis.",
  footerLine: "Satu Platform, Dua Hati, Satu Tujuan.",
  description:
    "MAWADDA adalah aplikasi dan website pencarian pasangan serius menuju pernikahan untuk Muslim dan Kristen di seluruh Indonesia, dengan profil terverifikasi dan ta'aruf yang didampingi perantara.",
} as const;

export const actions = {
  primary: { label: "Daftar Sekarang", href: "#unduh" },
  secondary: { label: "Masuk", href: "/masuk" },
} as const;

export const nav = {
  skip: "Langsung ke isi",
  menuLabel: "Menu",
  links: [
    { label: "Tentang", href: "#tentang" },
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Keunggulan", href: "#keunggulan" },
    { label: "Harga", href: "#harga" },
    { label: "Ta'aruf", href: "#taaruf" },
    { label: "FAQ", href: "#faq" },
  ],
  /** the one word that opens a panel (nav-mega): plain link columns, no picture card */
  panel: {
    under: "Tentang",
    columns: [
      {
        heading: "Platform",
        links: [
          { label: "Solusi MAWADDA", note: "Nilai agama dan etika", href: "#solusi" },
          { label: "Prinsip kami", note: "Pernikahan yang bermartabat", href: "#nilai" },
        ],
      },
      {
        heading: "Setelah ta'aruf",
        links: [
          { label: "Menuju pernikahan", note: "Rujukan wedding organizer", href: "#pernikahan" },
          { label: "Dampak dan manfaat", note: "Bagi keluarga dan masyarakat", href: "#dampak" },
        ],
      },
    ],
  },
} as const;

export const hero = {
  faiths: [
    { id: "muslim", label: "Muslim" },
    { id: "kristen", label: "Kristen" },
  ],
  h1: "Platform pencarian pasangan serius menuju pernikahan",
  lead:
    "Untuk Muslim dan Kristen di seluruh Indonesia: profil diverifikasi, pasangan dicocokkan sesuai kriteria dan keyakinan, lalu ta'aruf didampingi perantara MAWADDA. Gratis daftar, di Android dan iPhone.",
  trust: [
    "Profil Terverifikasi",
    "Aman & Privat",
    "Pencocokan Sesuai Kriteria",
    "Pendampingan yang Etis",
    "Menuju Pernikahan",
  ],
  phone: {
    title: "Temukan Pasangan Hidupmu",
    register: "Daftar Sekarang",
    login: "Masuk",
    label: "Layar sambutan aplikasi MAWADDA dengan tombol Daftar Sekarang dan Masuk",
  },
} as const;

export const challenges = {
  id: "tentang",
  h2: "Tantangan mencari pasangan hidup di era digital",
  intro: "Tujuh hal yang paling sering menghalangi orang Indonesia menemukan pasangan untuk menikah.",
  sumLabel: "Intinya:",
  lead:
    "Indonesia memiliki jutaan penduduk berstatus belum menikah, duda dan janda, namun menemukan pasangan yang serius, sesuai dan dapat dipercaya tetap menjadi tantangan.",
  items: [
    { icon: "signpost", title: "Sulit menemukan pasangan serius", body: "Banyak yang ingin menikah, tetapi sulit menemukan orang yang benar-benar berkomitmen." },
    { icon: "clock", title: "Lingkungan sosial terbatas", body: "Pekerjaan, tempat tinggal dan lingkaran pergaulan membatasi peluang bertemu calon pasangan." },
    { icon: "id", title: "Identitas dan status tidak pasti", body: "Sulit memastikan seseorang lajang, duda atau janda, dan bukan masih terikat pernikahan." },
    { icon: "alert", title: "Risiko penipuan dan manipulasi", body: "Perkenalan daring membuka celah bagi identitas palsu, penipuan uang dan hubungan pura-pura." },
    { icon: "family", title: "Tantangan duda dan janda", body: "Yang pernah menikah sering menghadapi stigma, tanggung jawab anak dan sulit memulai lagi." },
    { icon: "book", title: "Beda agama, nilai dan tujuan hidup", body: "Keyakinan dan harapan keluarga yang berbeda membuat hubungan berhenti sebelum menikah." },
    { icon: "ban", title: "Hubungan tanpa komitmen", body: "Banyak aplikasi perkenalan mengarah ke hubungan sementara yang tidak sejalan dengan nilai agama." },
  ],
} as const;

export const solution = {
  id: "solusi",
  h2: "Aplikasi dan website untuk pencarian pasangan serius",
  lead:
    "MAWADDA mempertemukan Muslim dengan Muslim dan Kristen dengan Kristen, lewat proses yang berlandaskan nilai agama dan etika.",
  pillars: [
    { icon: "faith", title: "Berlandaskan nilai agama", body: "Menghormati ajaran, keyakinan dan tradisi pernikahan Islam dan Kristen." },
    { icon: "scale", title: "Menjunjung etika dan moral", body: "Mengutamakan kesopanan, kejujuran, tanggung jawab dan hubungan yang bermartabat." },
    { icon: "rings", title: "Berorientasi pernikahan", body: "Bukan untuk hubungan sementara, khusus bagi yang serius membina keluarga." },
    { icon: "shield", title: "Aman dan terpercaya", body: "Identitas jelas, data terlindungi, dan setiap langkah butuh persetujuan kedua pihak." },
  ],
  laptopLabel: "Website MAWADDA di laptop dan rekomendasi pasangan di aplikasi ponsel",
  web: { title: "Platform Pencarian Pasangan Serius Menuju Pernikahan", a: "Website", b: "Aplikasi" },
  app: {
    title: "Rekomendasi pasangan",
    people: [
      { initial: "26", name: "26 tahun", meta: "Bandung · S1" },
      { initial: "29", name: "29 tahun", meta: "Surabaya · Guru" },
      { initial: "27", name: "27 tahun", meta: "Medan · Perawat" },
    ],
    note: "Hanya sesama keyakinan",
  },
} as const;

export const statement = {
  id: "nilai",
  label: "Prinsip kami",
  /** the strong part turns to the accent as it is read (word-highlight moment) */
  before: "Teknologi modern, nilai agama dan etika moral, bersama menuju ",
  strong: "pernikahan yang bermartabat.",
  stat: "±36,5 juta penduduk Indonesia usia 20–55 tahun berstatus belum kawin, cerai hidup atau cerai mati.",
  source: "Sumber: BPS, Long Form Sensus Penduduk 2020 (tabel 2022); angka usia 55 tahun diperkirakan.",
} as const;

export const howItWorks = {
  id: "cara-kerja",
  h2: "Cara kerja MAWADDA dalam 7 langkah",
  lead: "Mudah, aman, terarah dan beretika, dari pendaftaran sampai persiapan pernikahan.",
  steps: [
    { icon: "phone", title: "Daftar akun", body: "Unduh aplikasi atau buka website, lalu daftar sebagai pencari pasangan." },
    { icon: "id", title: "Verifikasi identitas", body: "Identitas dan status perkawinan (lajang, duda, janda) diperiksa." },
    { icon: "form", title: "Lengkapi profil & kriteria", body: "Isi profil, nilai hidup, keyakinan dan kriteria pasangan." },
    { icon: "match", title: "Pencocokan pasangan", body: "Sistem mencocokkan kriteria, nilai, lokasi dan keserasian." },
    { icon: "consent", title: "Persetujuan kedua pihak", body: "Perkenalan berlanjut hanya jika keduanya menyatakan minat." },
    { icon: "mediator", title: "Perantara & ta'aruf", body: "Ta'aruf (Muslim) atau perkenalan terarah (Kristen) bersama perantara." },
    { icon: "rings", title: "Menuju pernikahan", body: "Jika sepakat, persiapan pernikahan berlanjut dengan bimbingan." },
  ],
  featuresLabel: "Fitur aplikasi dan website",
  features: [
    { icon: "shield", label: "Profil Terverifikasi" },
    { icon: "lock", label: "Privasi Terjaga" },
    { icon: "match", label: "Pencocokan Cerdas" },
    { icon: "mediator", label: "Perantara Profesional" },
    { icon: "book", label: "Panduan Pernikahan" },
    { icon: "people", label: "Komunitas dan Dukungan" },
  ],
} as const;

export const differentiators = {
  id: "keunggulan",
  h2: "Lima keunggulan MAWADDA",
  lead: "Bukan sekadar aplikasi mencari pasangan: ekosistem jodoh yang serius, aman, beretika dan berorientasi pernikahan.",
  items: [
    { title: "Berorientasi pernikahan", body: "Fokus pada yang serius membina keluarga, bukan hubungan sementara." },
    { title: "Digital + human matchmaker", body: "Pencocokan cerdas ditambah perantara manusia yang berpengalaman dan beretika." },
    { title: "Berlandaskan nilai agama", body: "Menghormati ajaran dan tradisi pernikahan Muslim dan Kristen." },
    { title: "Verifikasi identitas & status", body: "Status lajang, duda atau janda diperiksa demi keamanan dan kepercayaan." },
    { title: "Pendampingan menuju pernikahan", body: "Bimbingan dan konsultasi sampai kedua pihak siap menikah." },
  ],
  photos: {
    mosque: {
      // TODO(client): replace with licensed photography of an Indonesian Muslim couple (peci and hijab) before a mosque
      src: "/img/photo-f187085584.jpg",
      alt: "Masjid Istiqlal di Jakarta di bawah langit biru sore hari",
    },
    church: {
      // TODO(client): replace with licensed photography of an Indonesian Christian couple before a church
      src: "/img/photo-f11971698-500.jpg",
      alt: "Gereja Katedral Jakarta dengan dua menara putih di bawah langit biru",
    },
  },
} as const;

export const taaruf = {
  id: "taaruf",
  h2: "Perjalanan ta'aruf online di MAWADDA",
  lead: "Enam langkah dari pendaftaran sampai sesi ta'aruf yang didampingi moderator.",
  steps: [
    { title: "Registrasi akun", body: "Daftar dengan data yang valid." },
    { title: "Lengkapi profil", body: "Isi dengan jujur dan serius." },
    { title: "Pencarian & pencocokan", body: "Calon sesuai kriteria Anda." },
    { title: "Persetujuan ta'aruf", body: "Keduanya setuju ikut sesi." },
    { title: "Pembayaran sesi", body: "Gratis bagi paket Premium." },
    { title: "Jadwal & persiapan", body: "Hadir bersama satu keluarga." },
  ],
  screens: {
    register: { brand: "Buat akun baru", a: "Pria", b: "Wanita", cta: "Daftar" },
    profile: { title: "Profil saya", rows: ["Data diri", "Latar belakang", "Pendidikan & pekerjaan", "Nilai dan komitmen", "Preferensi pasangan"] },
    match: { title: "Rekomendasi", name: "Usia 24 tahun", rows: ["Pendidikan S1", "Domisili Jakarta", "Sesuai preferensi"], cta: "Ajukan ta'aruf" },
    consent: { title: "Ta'aruf disetujui", rows: ["Kedua pihak setuju", "Membawa 1 keluarga", "Menentukan jadwal"] },
    payment: { title: "Pembayaran sesi", free: "Gratis (Premium)", freeNote: "Sesi pertama", paid: "Rp150.000", paidNote: "Sesi tambahan", cta: "Bayar & konfirmasi" },
    schedule: { title: "Sesi terkonfirmasi", rows: ["Sabtu, 10.00–11.00 WIB", "Video call di aplikasi", "Moderator MAWADDA"] },
  },
  session: {
    h3: "Sesi ta'aruf online ±60 menit",
    body: "Berlangsung dengan adab dan saling menghormati. Setelah sesi, keputusan dan langkah berikutnya menjadi tanggung jawab kedua pihak dan keluarga.",
    callLabel:
      "Tampilan video call sesi ta'aruf: calon pria, satu anggota keluarga pihak pria, moderator MAWADDA, calon wanita dan satu anggota keluarga pihak wanita",
    attendees: [
      { role: "Calon pria", kind: "man" },
      { role: "Keluarga pihak pria", kind: "elder-man" },
      { role: "Moderator MAWADDA", kind: "moderator" },
      { role: "Calon wanita", kind: "woman" },
      { role: "Keluarga pihak wanita", kind: "elder-woman" },
    ],
    timer: "60:00",
    values: [
      { title: "Aman & terpercaya", body: "Data diverifikasi, privasi dijaga." },
      { title: "Beretika & beradab", body: "Sesuai nilai agama masing-masing." },
      { title: "Melibatkan keluarga", body: "Langkah awal mempertemukan dua keluarga." },
      { title: "Didampingi moderator", body: "Sesi terarah, sopan dan profesional." },
      { title: "Menuju pernikahan", body: "Dengan niat yang baik, insyaAllah." },
    ],
  },
} as const;

export const pricing = {
  id: "harga",
  h2: "Harga langganan.",
  h2Muted: "Pendaftaran dan matching gratis untuk semua.",
  lead: "Setelah mendapat matching, pilih langganan di aplikasi untuk membuka profil lengkap dan berkirim pesan.",
  menLabel: "Langganan pria",
  men: [
    { name: "Basic", period: "1 bulan", price: "Rp100.000", features: ["Buka profil lengkap", "Kirim & balas pesan", "Akses penuh 30 hari"] },
    { name: "Standard", period: "3 bulan", price: "Rp150.000", features: ["Buka profil lengkap", "Kirim & balas pesan", "Akses penuh 90 hari"] },
    { name: "Extended", period: "6 bulan", price: "Rp200.000", features: ["Buka profil lengkap", "Kirim & balas pesan", "Akses penuh 180 hari"] },
    {
      name: "Premium",
      period: "6 bulan",
      price: "Rp300.000",
      featured: true,
      badge: "Termasuk ta'aruf",
      features: ["Semua fitur paket Extended", "1 sesi ta'aruf bersama perantara MAWADDA", "Tanpa biaya tambahan untuk sesi itu"],
    },
  ],
  womenId: "harga-wanita",
  womenH2: "Langganan untuk wanita",
  women: {
    name: "Wanita",
    period: "per bulan",
    price: "Rp10.000",
    features: ["Melihat profil pria: gratis", "Membalas semua pesan pria selama langganan aktif", "Tanpa bayaran per pesan"],
    screen: {
      label: "Layar aplikasi: berlangganan paket Wanita Rp10.000 per bulan",
      title: "Paket Wanita",
      inbox: "Pesan masuk",
      messages: ["Pesan dari pria, 29 tahun", "Pesan dari pria, 31 tahun"],
      cta: "Berlangganan Rp10.000",
      note: "Batalkan kapan saja",
    },
  },
  promises: [
    { icon: "people", text: "Pendaftaran & Matching Gratis untuk semua" },
    { icon: "shield", text: "Sistem Langganan Jelas & Transparan" },
    { icon: "lotus", text: "Menghormati Wanita, Menjaga Adab, Memuliakan Niat" },
  ],
  note: "Sesi ta'aruf tambahan Rp150.000 per sesi untuk paket Basic, Standard dan Extended.",
} as const;

export const wedding = {
  id: "pernikahan",
  h2: "Dari ta'aruf menuju pernikahan",
  lead: "MAWADDA menghubungkan pasangan dengan wedding organizer (WO) yang terdaftar dan terverifikasi.",
  chapters: [
    {
      title: "1–2 · Selepas ta'aruf, berkenalan dengan WO",
      body: "Setelah kedua keluarga sepakat, MAWADDA memperkenalkan WO terdaftar yang profesional dan sesuai kebutuhan Anda.",
      visual: "wo-list",
    },
    {
      title: "3–4 · Konsultasi paket dan perencanaan acara",
      body: "Bersama WO, pilih venue, katering halal, dekorasi dan koordinasi acara, disesuaikan dengan anggaran.",
      visual: "plan",
    },
    {
      title: "5–6 · Hari pernikahan dan kehidupan baru",
      body: "Pernikahan berlangsung bersama WO pilihan Anda, dan dua keluarga memulai rumah tangga yang sakinah.",
      visual: "photo",
    },
  ],
  woList: {
    title: "WO terverifikasi",
    items: [
      { name: "WO mitra · Jakarta Selatan", meta: "Paket akad & resepsi" },
      { name: "WO mitra · Bandung", meta: "Paket pemberkatan & resepsi" },
      { name: "WO mitra · Surabaya", meta: "Paket katering halal" },
    ],
    label: "Daftar wedding organizer terverifikasi di aplikasi MAWADDA",
  },
  plan: {
    title: "Rencana acara",
    items: ["Venue (indoor / outdoor)", "Katering halal", "Dekorasi", "Koordinasi acara"],
    label: "Daftar perencanaan acara pernikahan: venue, katering, dekorasi dan koordinasi acara",
  },
  photo: {
    // TODO(client): replace with a licensed photograph from a partner wedding organizer
    src: "/img/photo-f76953372-960.jpg",
    alt: "Dua cincin kawin emas di atas halaman buku yang terbuka",
  },
} as const;

export const impact = {
  id: "dampak",
  h2: "Dampak dan manfaat MAWADDA",
  lead: "Perkenalan yang terarah dan bertanggung jawab memberi manfaat bagi keluarga dan masyarakat.",
  items: [
    { title: "Mengurangi permasalahan sosial", body: "Saluran perkenalan yang terarah, aman dan bertanggung jawab." },
    { title: "Melindungi hak dan martabat wanita", body: "Persetujuan, keselamatan, privasi dan kebebasan wanita diutamakan." },
    { title: "Memperkuat institusi keluarga", body: "Keluarga dilibatkan sejak awal demi hubungan yang kukuh." },
    { title: "Menjunjung nilai agama dan etika", body: "Perkenalan yang beradab sesuai ajaran Islam dan Kristen." },
    { title: "Mendorong pernikahan yang bertanggung jawab", body: "Memahami keserasian, keuangan dan tujuan berkeluarga." },
    { title: "Membangun kepercayaan digital", body: "Verifikasi identitas dan status, serta perlindungan data." },
    { title: "Mendukung ekonomi domestik", body: "Peluang usaha bagi WO dan industri pernikahan lokal." },
  ],
  photo: {
    src: "/img/photo-f47963756.jpg",
    alt: "Stupa Candi Borobudur saat matahari terbit dengan gunung berapi di kejauhan",
  },
} as const;

export const faq = {
  id: "faq",
  h2: "Pertanyaan yang sering diajukan",
  lead: "Belum menemukan jawaban? Tim kami membalas lewat email.",
  contact: "Kirim email ke tim MAWADDA",
  items: [
    {
      q: "Bagaimana identitas dan status saya diverifikasi?",
      a: "Saat mendaftar Anda mengirim dokumen identitas dan status perkawinan (lajang, duda atau janda). Tim MAWADDA memeriksanya sebelum profil Anda tampil untuk pengguna lain.",
    },
    {
      q: "Siapa yang bisa melihat profil saya?",
      a: "Hanya pengguna terverifikasi dengan keyakinan yang sama. Profil lengkap dan pesan terbuka lewat langganan aktif, dan perkenalan berlanjut hanya dengan persetujuan Anda.",
    },
    {
      q: "Bagaimana cara kerja pencocokan?",
      a: "Sistem membandingkan kriteria, nilai hidup, keyakinan dan lokasi Anda dengan calon yang sesuai. Kedua pihak harus menyatakan minat sebelum perkenalan berlanjut.",
    },
    {
      q: "Apa peran perantara MAWADDA?",
      a: "Perantara adalah pendamping manusia yang memandu ta'aruf atau perkenalan terarah, memoderasi sesi online bersama keluarga, dan menjaga adab selama proses.",
    },
    {
      q: "Mengapa biaya untuk wanita hanya Rp10.000?",
      a: "Untuk menghormati wanita dan menjaga niat. Wanita melihat profil pria gratis dan membayar Rp10.000 per bulan untuk membalas semua pesan pria.",
    },
    {
      q: "Apakah biaya langganan bisa dikembalikan?",
      a: "Ketentuan pengembalian dana tercantum di Syarat & Ketentuan dan ditampilkan sebelum Anda membayar. Jika ada kendala pembayaran, hubungi tim kami lewat email.",
    },
    {
      q: "Apa beda proses untuk Muslim dan Kristen?",
      a: "Pencocokan selalu sesama keyakinan. Pengguna Muslim menjalani ta'aruf bersama perantara; pengguna Kristen menjalani perkenalan terarah sesuai nilai Kristiani.",
    },
  ],
} as const;

export const closing = {
  id: "unduh",
  h2: brand.tagline,
  line: "Pendaftaran dan matching gratis. Unduh MAWADDA di Android atau iPhone.",
  stores: {
    googlePlay: { small: "Dapatkan di", big: "Google Play", label: "Unduh MAWADDA di Google Play" },
    appStore: { small: "Unduh di", big: "App Store", label: "Unduh MAWADDA di App Store" },
  },
} as const;

export const footer = {
  columns: [
    {
      heading: "Tentang",
      links: [
        { label: "Tantangan", href: "#tentang" },
        { label: "Solusi", href: "#solusi" },
        { label: "Dampak", href: "#dampak" },
      ],
    },
    {
      heading: "Layanan",
      links: [
        { label: "Cara Kerja", href: "#cara-kerja" },
        { label: "Ta'aruf", href: "#taaruf" },
        { label: "Menuju pernikahan", href: "#pernikahan" },
      ],
    },
    {
      heading: "Bantuan",
      links: [
        { label: "Harga", href: "#harga" },
        { label: "FAQ", href: "#faq" },
        { label: "Kontak", href: `mailto:${CONTACT_EMAIL}` },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Kebijakan Privasi", href: "/privasi" },
        { label: "Syarat & Ketentuan", href: "/syarat" },
      ],
    },
  ],
  year: 2026,
  rights: "MAWADDA",
} as const;
