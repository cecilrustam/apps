export const APP_URL = '#';

export type ContentStatus = 'To Do' | 'In Progress' | 'Published';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TargetUserItem {
  name: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  name: string;
  description: string;
  mockupFile: string;
  alt: string;
  statuses?: ContentStatus[];
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  mockupFile: string;
  alt: string;
}

export interface TeamMemberItem {
  name: string;
  initials: string;
  role: string;
  description: string;
}

export interface ContactItem {
  id: 'email' | 'instagram' | 'github';
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export const SITE_CONTENT = {
  brandName: 'Kontenly',
  nav: {
    links: [
      { label: 'Masalah', href: '#masalah' },
      { label: 'Fitur', href: '#fitur' },
      { label: 'Cara Kerja', href: '#cara-kerja' },
      { label: 'Tim', href: '#tim' },
      { label: 'Kontak', href: '#kontak' },
    ] satisfies NavLinkItem[],
    ctaLabel: 'Coba aplikasi',
    mobileMenuOpenLabel: 'Buka menu navigasi',
    mobileMenuCloseLabel: 'Tutup menu navigasi',
  },
  hero: {
    appName: 'Kontenly',
    headline: 'Plan it, Post it, Track it.',
    tagline: 'Smart Planning, Better Posting',
    primaryCta: 'Coba aplikasi',
    secondaryCta: 'Lihat fitur',
    mockupFile: 'fitur-1-calendar.png',
    mockupAlt: 'Tampilan Content Calendar aplikasi Kontenly',
  },
  problemAndUsers: {
    intro:
      'Dalam mengelola media sosial, individu maupun tim sering mengalami kesulitan dalam merencanakan jadwal publikasi dan memantau perkembangan konten secara teratur. Pengelolaan konten biasanya masih dilakukan melalui Excel, grup WhatsApp, atau catatan pribadi yang terpisah sehingga informasi mudah tercecer dan kurang terorganisasi.',
    problemsTitle: 'Masalah yang ingin diselesaikan',
    problems: [
      'Jadwal unggah konten sering tidak teratur dan berisiko terlewat.',
      'Ide konten, caption, dan konsep publikasi tersebar di berbagai tempat.',
      'Sulit mengetahui perkembangan setiap konten, mulai dari tahap perencanaan hingga sudah dipublikasikan.',
      'Data performa konten seperti views, likes, komentar, dan share tidak terdokumentasi dengan baik.',
      'Pengguna kesulitan mengevaluasi perkembangan media sosial karena harus memeriksa performa setiap konten secara terpisah.',
    ],
    usersTitle: 'Untuk siapa Kontenly?',
    usersIntro:
      'Kontenly ditujukan kepada individu maupun kelompok yang aktif mengelola media sosial, baik untuk kebutuhan pribadi, organisasi, maupun profesional, seperti:',
    users: [
      {
        name: 'Social Media Officer',
        description:
          'Orang yang bertanggung jawab mengelola akun media sosial perusahaan atau instansi.',
      },
      {
        name: 'Content Creator',
        description:
          'Individu yang rutin membuat dan mempublikasikan konten di media sosial.',
      },
      {
        name: 'Admin Media Sosial',
        description:
          'Orang yang bertugas mengatur jadwal unggahan dan mengelola akun media sosial.',
      },
      {
        name: 'Tim Humas dan Komunikasi Digital',
        description:
          'Tim yang mengelola informasi, publikasi, dan aktivitas komunikasi melalui media sosial.',
      },
      {
        name: 'Tim Media Sosial Organisasi atau UMKM',
        description:
          'Kelompok yang menggunakan media sosial untuk promosi dan penyebaran informasi.',
      },
    ] satisfies TargetUserItem[],
  },
  features: {
    title: 'Tiga Fitur Unggulan',
    items: [
      {
        id: 'calendar',
        name: 'Content Calendar',
        description:
          'Susun jadwal unggah berdasarkan tanggal, waktu, dan platform.',
        mockupFile: 'fitur-1-calendar.png',
        alt: 'Tampilan fitur Content Calendar di aplikasi Kontenly',
      },
      {
        id: 'management',
        name: 'Content Management',
        description:
          'Simpan ide dan caption, lalu atur status To Do, In Progress, dan Published.',
        mockupFile: 'fitur-2-management.png',
        alt: 'Tampilan fitur Content Management di aplikasi Kontenly',
        statuses: ['To Do', 'In Progress', 'Published'],
      },
      {
        id: 'report',
        name: 'Performance Report',
        description:
          'Catat views, likes, komentar, dan share, lalu lihat perkembangannya dalam grafik.',
        mockupFile: 'fitur-3-report.png',
        alt: 'Tampilan fitur Performance Report di aplikasi Kontenly',
      },
    ] satisfies FeatureItem[],
  },
  howItWorks: {
    title: 'Cara Kerja dalam 3 Langkah',
    items: [
      {
        number: '1',
        title: 'Rencanakan',
        description: 'Tulis ide konten dan tentukan jadwal unggahnya.',
        mockupFile: 'langkah-1-rencanakan.png',
        alt: 'Tampilan langkah 1 Rencanakan di aplikasi Kontenly',
      },
      {
        number: '2',
        title: 'Publikasikan',
        description: 'Ikuti jadwal dan ubah status konten sampai Published.',
        mockupFile: 'langkah-2-publikasikan.png',
        alt: 'Tampilan langkah 2 Publikasikan di aplikasi Kontenly',
      },
      {
        number: '3',
        title: 'Evaluasi',
        description: 'Input data performa dan lihat laporannya.',
        mockupFile: 'langkah-3-evaluasi.png',
        alt: 'Tampilan langkah 3 Evaluasi di aplikasi Kontenly',
      },
    ] satisfies StepItem[],
  },
  cta: {
    headline: 'Siap merapikan jadwal konten kamu?',
    buttonLabel: 'Coba aplikasi',
  },
  team: {
    title: 'Tim Pengembang',
    subtitle:
      'Kontenly dibuat oleh tim kami untuk membantu pengelolaan konten media sosial.',
    members: [
      {
        name: 'Pricilla Andita Nesya',
        initials: 'PA',
        role: 'Project Manager',
        description:
          'Mengatur jadwal kerja dan memastikan semua fitur selesai tepat waktu.',
      },
      {
        name: 'Sahla Aulia',
        initials: 'SA',
        role: 'UI/UX Designer',
        description: 'Merancang alur aplikasi dan tampilan layar.',
      },
      {
        name: 'Raisa Fahira',
        initials: 'RF',
        role: 'Front-end Developer',
        description: 'Membangun halaman dan komponen antarmuka.',
      },
      {
        name: 'Gadis Dwin Islami',
        initials: 'GD',
        role: 'Front-end Developer',
        description:
          'Mengembangkan fitur kalender, konten, dan grafik laporan.',
      },
      {
        name: 'Aisya Aulia Hermawan',
        initials: 'AA',
        role: 'Content Writer',
        description:
          'Menyusun teks landing page, caption contoh, dan panduan penggunaan.',
      },
      {
        name: 'Moza Qorisu',
        initials: 'MQ',
        role: 'QA & Documentation',
        description: 'Menguji aplikasi dan menyusun dokumentasi proyek.',
      },
    ] satisfies TeamMemberItem[],
  },
  contact: {
    title: 'Hubungi Kami',
    intro: 'Punya pertanyaan atau saran? Hubungi tim Kontenly.',
    items: [
      {
        id: 'email',
        label: 'Email',
        value: 'kontenly.team@gmail.com',
        href: 'mailto:kontenly.team@gmail.com',
        external: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        value: '@kontenly.app',
        href: 'https://instagram.com/kontenly.app',
        external: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'https://github.com/kontenly-team/kontenly',
        href: 'https://github.com/kontenly-team/kontenly',
        external: true,
      },
    ] satisfies ContactItem[],
  },
  footer: {
    copyright: '© 2026 Kontenly',
  },
} as const;
