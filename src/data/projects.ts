export type ProjectStatus = "Live" | "On Development";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  /** Short description used on the home page card and in the page metadata. */
  des: string;
  /** Home page card image. */
  img: string;
  /** Large image at the top of the detail page. */
  cover: string;
  accent: string;
  status: ProjectStatus;
  year: string;
  platform: string;
  role: string;
  stack: { name: string; icon: string }[];
  /** The first link is rendered as the primary button. */
  links: { label: string; url: string }[];
  github?: string;
  overview: string;
  features: string[];
  sections: { title: string; body: string }[];
  gallery: { src: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    tagline: "Portfolio interaktif dengan 3D dan motion design",
    des: "A personal website built with Next.js to showcase my work and experience as a developer. Designed with a modern and interactive style to leave a professional impression.",
    img: "/cover2.webp",
    cover: "/c1.webp",
    accent: "#CBACF9",
    status: "Live",
    year: "2025",
    platform: "Web",
    role: "Designer & Frontend Developer",
    stack: [
      { name: "Next.js", icon: "/next.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "TypeScript", icon: "/ts.svg" },
      { name: "Three.js", icon: "/three.svg" },
      { name: "Framer Motion", icon: "/fm.svg" },
    ],
    links: [
      { label: "Lihat Live Site", url: "https://itsrani.tech" },
    ],
    overview: "Website portfolio pribadi yang dibangun dari nol dengan Next.js App Router. Fokusnya bukan cuma menampilkan daftar project, tapi membangun kesan pertama yang kuat lewat motion design, elemen 3D interaktif, dan tipografi yang berani — sambil tetap menjaga performa tetap ringan.",
    features: [
      "Hero 3D interaktif dengan React Three Fiber",
      "Animasi scroll-driven memakai Framer Motion",
      "Bento grid layout untuk section About",
      "Globe 3D yang di-lazy-load saat masuk viewport",
      "Fully responsive dari mobile sampai desktop",
    ],
    sections: [
      {
        title: "Tantangan",
        body: "Menampilkan elemen 3D dan animasi yang banyak tanpa membuat halaman jadi berat. Versi awal sempat mengirim 569 kB JavaScript dan 29 MB gambar ke browser.",
      },
      {
        title: "Solusi",
        body: "Three.js dan Lottie dipisah dari bundle awal lewat dynamic import, semua canvas WebGL dibatasi device pixel ratio-nya dan berhenti render saat keluar viewport, dan seluruh aset gambar dikonversi ke WebP pada ukuran tampil sebenarnya.",
      },
      {
        title: "Hasil",
        body: "First Load JS turun dari 569 kB ke 266 kB, dan total gambar yang diunduh turun dari 29 MB ke sekitar 276 KB — tanpa mengurangi satupun elemen visual.",
      },
    ],
    gallery: [
      { src: "/c1.webp", caption: "Hero section dengan blob 3D interaktif" },
    ],
  },
  {
    slug: "caredokter",
    title: "Caredokter — Healthcare App",
    tagline: "Layanan rumah sakit dalam genggaman",
    des: "A mobile app that lets users book healthcare services and doctors at Mandaya Royal Puri Hospital. Bringing healthcare services right to your fingertips.",
    img: "/cover.webp",
    cover: "/cover.webp",
    accent: "#7FB3FF",
    status: "Live",
    year: "2024",
    platform: "Android & iOS",
    role: "Mobile Developer",
    stack: [
      { name: "Flutter", icon: "/flutter.svg" },
      { name: "Dart", icon: "/dart.svg" },
      { name: "Firebase", icon: "/firebase.svg" },
      { name: "Android", icon: "/android.svg" },
      { name: "iOS", icon: "/ios.svg" },
    ],
    links: [
      { label: "Lihat Live Site", url: "https://caredokter.com/download/" },
    ],
    overview: "Aplikasi mobile resmi Mandaya Royal Hospital Puri yang memungkinkan pasien mencari dokter berdasarkan spesialisasi, melihat jadwal praktik, dan membuat janji temu langsung dari ponsel — menghilangkan kebutuhan antre di loket untuk pendaftaran.",
    features: [
      "Pencarian dokter berdasarkan spesialisasi dan subspesialisasi",
      "Jadwal praktik dokter secara real-time",
      "Booking janji temu dengan pemilihan tanggal dan slot waktu",
      "Konsultasi tatap muka maupun online",
      "Rilis di Play Store dan App Store",
    ],
    sections: [
      {
        title: "Konteks",
        body: "Proyek klien untuk Mandaya Royal Hospital Puri. Aplikasi harus bisa dipakai oleh pasien dari berbagai kelompok usia, termasuk lansia yang tidak terbiasa dengan aplikasi mobile.",
      },
      {
        title: "Fokus pengerjaan",
        body: "Alur booking dibuat sesedikit mungkin langkahnya, dengan hierarki visual yang jelas di setiap layar. Implementasi mengikuti desain interaksi yang cukup kompleks dari tim UI/UX.",
      },
    ],
    gallery: [
      {
        src: "/cover.webp",
        caption: "Pencarian dokter, jadwal kunjungan, dan pemilihan slot",
      },
    ],
  },
  {
    slug: "michan",
    title: "Michan — Mabar Online App",
    tagline: "Cari teman mabar, chat, dan voice room dalam satu app",
    des: "A mobile app that connects users to play together with pro players or other registered players. Includes features like chat, voice calls, and audio rooms.",
    img: "/cover5.webp",
    cover: "/c4.webp",
    accent: "#FF8A3D",
    status: "Live",
    year: "2024",
    platform: "Android & iOS",
    role: "Mobile Developer",
    stack: [
      { name: "Flutter", icon: "/flutter.svg" },
      { name: "Dart", icon: "/dart.svg" },
      { name: "ZEGOCLOUD", icon: "/zg.svg" },
      { name: "Stream", icon: "/stream.svg" },
      { name: "Firebase", icon: "/firebase.svg" },
      { name: "Android", icon: "/android.svg" },
      { name: "iOS", icon: "/ios.svg" },
    ],
    links: [
      {
        label: "Lihat di Play Store",
        url: "https://play.google.com/store/apps/details?id=com.krealogi.michan",
      },
      {
        label: "Lihat di App Store",
        url: "https://apps.apple.com/id/app/michan/id6753935556?l=id",
      },
    ],
    overview: "Platform yang mempertemukan gamer dengan pro player atau sesama pemain untuk main bareng. Selain matchmaking, aplikasi ini punya lapisan sosial yang lengkap: chat real-time, voice call, dan audio room ala Clubhouse untuk komunitas.",
    features: [
      "Matchmaking dengan pro player dan pemain terdaftar",
      "Chat real-time berbasis Stream",
      "Voice call dan audio room memakai ZEGOCLOUD",
      "Sistem leaderboard dan profil pemain",
      "Gifting dan event dalam aplikasi",
    ],
    sections: [
      {
        title: "Tantangan",
        body: "Menggabungkan dua SDK real-time berat — ZEGOCLOUD untuk audio dan Stream untuk chat — dalam satu aplikasi Flutter, tanpa saling berebut resource dan tetap stabil saat audio room ramai.",
      },
      {
        title: "Fokus pengerjaan",
        body: "Manajemen state untuk sesi audio yang berjalan bersamaan dengan chat, serta penanganan lifecycle agar koneksi voice tidak putus saat aplikasi berpindah ke background.",
      },
    ],
    gallery: [
      {
        src: "/c4.webp",
        caption: "Leaderboard dan audio room dengan multi-speaker",
      },
    ],
  },
  {
    slug: "passionx",
    title: "Passion X — Dealer Management App",
    tagline: "Operasional dealer sparepart dalam satu aplikasi",
    des: "An Android app for dealer management — orders, financials, shipment, rewards, and sales monitoring in real time, built for Krealogi Inovasi Digital.",
    img: "/cover-passionx.webp",
    cover: "/cover-passionx.webp",
    accent: "#4F8BFF",
    status: "Live",
    year: "2025",
    platform: "Android",
    role: "Mobile Developer",
    stack: [
      { name: "Flutter", icon: "/flutter.svg" },
      { name: "Dart", icon: "/dart.svg" },
      { name: "Android", icon: "/android.svg" },
    ],
    links: [
      {
        label: "Lihat di Play Store",
        url: "https://play.google.com/store/apps/details?id=com.krealogiid.passionx",
      },
    ],
    overview: "Passion X (Part Authorized System Monitoring) adalah aplikasi manajemen dealer untuk distribusi sparepart. Aplikasi ini menyatukan hal-hal yang sebelumnya tersebar di banyak sistem — pemesanan, tagihan, pengiriman, sampai pemantauan kinerja salesman — ke dalam satu aplikasi dengan akses multi-role.",
    features: [
      "Order & pembelian: data order harian, riwayat, simulasi harga, sales program, dan flash sale",
      "Finansial: plafon dealer, outstanding, billing, tagihan, dan virtual account",
      "Pengiriman: rencana kirim, status, tracking, dan konfirmasi penerimaan",
      "Reward poin: poin keaktifan, redeem hadiah, dan monitoring perolehan",
      "Monitoring: dashboard bisnis, target quantity/amount, dan laporan performa salesman",
      "Manajemen akun multi-role: Dealer, Main Dealer, Salesman, Warehouse, Driver, dan Admin",
    ],
    sections: [
      {
        title: "Konteks",
        body: "Dibangun untuk Krealogi Inovasi Digital sebagai sistem monitoring resmi jaringan dealer sparepart. Penggunanya bukan satu tipe orang — dealer, salesman, tim gudang, dan driver punya kebutuhan dan kewenangan yang berbeda di aplikasi yang sama.",
      },
      {
        title: "Tantangan",
        body: "Merancang satu aplikasi yang melayani enam peran sekaligus tanpa membuat antarmukanya terasa penuh. Setiap peran hanya boleh melihat menu dan data yang relevan, sementara data finansial seperti plafon, outstanding, dan faktur harus akurat dan real-time.",
      },
      {
        title: "Pendekatan",
        body: "Navigasi dibuat berbasis pencarian menu supaya jumlah fitur yang banyak tidak memenuhi layar utama. Data berat seperti target dan pencapaian salesman ditampilkan bertingkat — ringkasan dulu, detail menyusul saat dibuka — agar tetap ringan di perangkat kelas menengah yang umum dipakai di lapangan.",
      },
    ],
    gallery: [
      {
        src: "/px-fitur.webp",
        caption: "Home dengan search menu dan akses cepat ke seluruh fitur utama",
      },
      {
        src: "/px-target.webp",
        caption: "Target quantity & amount per dealer beserta progres pencapaian",
      },
      {
        src: "/px-salesman.webp",
        caption: "Monitoring kinerja salesman: billing, supply, dan jumlah toko",
      },
      {
        src: "/px-faktur.webp",
        caption: "Detail faktur dengan breakdown item, DPP/PPN, dan pembayaran virtual account",
      },
    ],
  },
  {
    slug: "lincah",
    title: "Lincah.id — Kirim Paket Bisa COD",
    tagline: "Agregator kurir dengan COD untuk seller online",
    des: "A courier aggregator app for online sellers — compare shipping and COD fees across couriers, manage shipments in bulk, and track COD settlement in one dashboard.",
    img: "/cover-lincah.webp",
    cover: "/cover-lincah.webp",
    accent: "#F2545B",
    status: "Live",
    year: "2025",
    platform: "Android & iOS",
    role: "Mobile Developer",
    stack: [
      { name: "Flutter", icon: "/flutter.svg" },
      { name: "Dart", icon: "/dart.svg" },
      { name: "Android", icon: "/android.svg" },
      { name: "iOS", icon: "/ios.svg" },
    ],
    links: [
      {
        label: "Lihat di Play Store",
        url: "https://play.google.com/store/apps/details?id=com.lincah.id.prd",
      },
      {
        label: "Lihat di App Store",
        url: "https://apps.apple.com/id/app/lincah-kirim-paket-bisa-cod/id6759896108",
      },
    ],
    overview: "Lincah.id adalah aplikasi agregator kurir untuk seller online. Alih-alih membuka aplikasi tiap ekspedisi satu per satu, seller bisa membandingkan ongkir dan biaya COD antar kurir, mengelola pengiriman secara massal, dan memantau pencairan COD dari satu dashboard.",
    features: [
      "Dashboard real-time dengan perbandingan ongkir dan biaya COD antara seller, Lincah, dan kurir",
      "Pengelolaan pengiriman terstruktur: daftar kiriman, laporan masalah (RTS, gagal kirim), dan bulk action untuk pengiriman massal",
      "Cek resi, cek ongkir, dan skor buyer sebelum menerima order COD",
      "Laporan terperinci: jumlah order COD/non-COD, invoice, dan cetak resi",
      "Pemantauan pencairan COD, rekonsiliasi, dan biaya return",
      "Sistem tiket untuk menangani keluhan pengiriman",
      "Akses berbasis RBAC (Role-Based Access Control) dengan widget dan template",
    ],
    sections: [
      {
        title: "Masalah",
        body: "Seller online biasanya memakai beberapa ekspedisi sekaligus. Akibatnya ongkir, status kiriman, dan pencairan COD tersebar di banyak aplikasi, dan tidak ada satu tempat untuk melihat berapa sebenarnya biaya kirim yang keluar.",
      },
      {
        title: "Pendekatan",
        body: "Seluruh kurir disatukan di balik satu dashboard, dengan perbandingan biaya ditampilkan berdampingan sebelum seller memilih. Untuk seller volume besar, aksi massal dan sistem antrean dipakai agar ratusan order bisa diproses sekaligus tanpa menunggu satu per satu.",
      },
      {
        title: "Catatan teknis",
        body: "Bagian tersulitnya ada di data COD — uang yang berpindah antara pembeli, kurir, dan seller harus tercatat konsisten lewat status pencairan, rekonsiliasi, dan biaya return, sementara datanya terus berubah mengikuti update dari masing-masing kurir.",
      },
    ],
    gallery: [
      {
        src: "/lincah-home.webp",
        caption: "Home: cek resi, cek ongkir, skor buyer, dan ringkasan laporan COD",
      },
      {
        src: "/lincah-ringkasan.webp",
        caption: "Ringkasan pengiriman beserta total ongkos kirim yang dihemat",
      },
      {
        src: "/lincah-pengiriman.webp",
        caption: "Cek pengiriman lintas kurir dengan status COD per order",
      },
      {
        src: "/lincah-tiket.webp",
        caption: "Sistem tiket untuk menangani keluhan pengiriman",
      },
    ],
  },
  {
    slug: "Notra",
    title: "Notra — Financial App",
    tagline: "A financial record-keeping app integrated with AI",
    des: "A financial record-keeping app integrated with AI to simplify and organize life.",
    img: "/cnotra.png",
    cover: "/cnotra.png",
    accent: "#8B5CF6",
    status: "Live",
    year: "2024",
    platform: "Mobile",
    role: "Designer & Developer",
    stack: [
      { name: "Flutter", icon: "/flutter.svg" },
      { name: "Dart", icon: "/dart.svg" },
      { name: "Firebase", icon: "/firebase.svg" },
      { name: "Android", icon: "/android.svg" },
      { name: "iOS", icon: "/ios.svg" },
    ],
    links: [
      {
        label: "Lihat di GitHub",
        url: "https://github.com/CodeMate-Studio/Notra",
      },
    ],
    github: "https://github.com/CodeMate-Studio/Notra.git",
    overview: "Aplikasi pencatatan keuangan yang terintegrasi dengan AI untuk mempermudah dan membuat hidup lebih teratur.",
    features: [
      "Gunakan scan struk, input suara, atau teks bebas untuk mencatat transaksi lebih praktis.",
      "Catat transaksi langsung melalui WhatsApp tanpa perlu membuka aplikasi.",
      "Buat anggaran dan pantau penggunaan budget secara real-time.",
      "Kelola dan pantau transaksi keuangan bersama anggota keluarga dalam satu grup.",
      "Unduh laporan transaksi dalam format CSV atau PDF untuk kebutuhan dokumentasi.",
    ],
    sections: [
      {
        title: "Ide",
        body: "Mengelola keuangan sehari-hari sering terasa merepotkan karena pencatatan masih dilakukan secara manual dan tidak terorganisir. Notra hadir sebagai solusi pencatatan keuangan yang terintegrasi dengan AI, membantu pengguna mencatat transaksi, mengatur budget, memantau pengeluaran, dan memahami kondisi keuangan dengan cara yang lebih sederhana, praktis, dan terstruktur.",
      },
    ],
    gallery: [
      { src: "/guidenotra.png", caption: "Catat. Kelola. Raih Tujuanmu" },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

/** Previous and next project, wrapping around at both ends of the list. */
export const getAdjacentProjects = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    prev: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
};
