// Indonesian interface strings, in formal standard Indonesian (bahasa baku,
// addressing the reader as "Anda"). Written for meaning rather than
// translated word for word. tests/content.spec.ts keeps its keys in step with en.ts.
import type { LocaleStrings } from '../types'

export default {
  meta: {
    title: 'Muhammad Nabil Rinaldi | AI Fullstack Engineer',
    description:
      'Portofolio Muhammad Nabil Rinaldi, AI fullstack engineer: server MCP basis data yang tidak dapat disalahgunakan oleh AI, gateway keamanan yang terukur untuk alat agen AI, harness evaluasi agen, pelacakan permintaan agen dari ujung ke ujung, dan pipeline agen yang berjalan tanpa pengawasan selama sebelas minggu.',
  },
  nav: {
    label: 'Navigasi utama',
    skip: 'Langsung ke konten',
    work: 'Karya',
    about: 'Profil',
    contact: 'Kontak',
    language: 'Bahasa',
  },
  about: {
    heading: 'Profil',
    name: 'Muhammad Nabil Rinaldi',
    role: 'AI Fullstack Engineer',
    lead: 'Saya Nabil, seorang AI fullstack engineer. Saya membangun agen AI beserta bagian-bagian yang membuatnya bisa diandalkan: batas atas apa yang boleh disentuhnya, uji yang menangkap perubahan yang memperburuknya, dan catatan atas apa yang dilakukannya.',
    experience:
      'Saya telah membangun sistem AI secara profesional selama sekitar satu tahun, sebagai full-stack AI engineer dan product manager di sebuah startup perangkat lunak AI, setelah sebelumnya bekerja di bidang analisis data dan pengembangan frontend.',
    facts: {
      location: {
        label: 'Berdomisili di',
        text: 'Jakarta, Indonesia. Terbuka untuk kerja jarak jauh maupun pindah domisili.',
      },
      seeking: {
        label: 'Mencari',
        text: 'Peran AI engineering, penuh waktu atau kontrak, dengan pemberitahuan satu bulan.',
      },
    },
  },
  featured: { label: 'Unggulan', draft: 'Draf, belum diterbitkan' },
  stages: {
    start: 'Mulai dari sini',
    finished: 'Karya selesai lainnya',
    progress: 'Sedang dikerjakan dan direncanakan',
  },
  categories: {
    portfolio: 'Proyek portofolio',
    opensource: 'Kontribusi sumber terbuka',
    other: 'Karya lainnya',
  },
  status: {
    live: 'Aktif',
    ci: 'CI',
    archived: 'Diarsipkan',
    wip: 'Dalam pengerjaan',
    proposed: 'Diusulkan',
    review: 'Sedang ditinjau',
  },
  projectsPage: {
    heading: 'Semua proyek',
    lead: 'Setiap proyek menautkan kode sumbernya serta bukti yang mendukung klaimnya.',
  },
  project: {
    back: 'Semua proyek',
    notFound: 'Proyek yang Anda cari tidak ditemukan.',
    stack: 'Teknologi',
    status: 'Status',
    screenshots: 'Tur singkat',
    key: 'Keterangan',
    links: 'Tautan',
    loadFailed: 'Isi halaman ini gagal dimuat, mungkin karena situs diperbarui setelah halaman ini dibuka.',
    reload: 'Muat ulang halaman',
  },
  contact: {
    heading: 'Kontak',
    text: 'Silakan menghubungi saya mengenai karya mana pun di sini. Rincian setiap proyek tersedia di repositorinya, dan buktinya disajikan dalam studi kasus.',
    links: { github: 'GitHub', email: 'Surel', linkedin: 'LinkedIn', cv: 'CV (PDF)' },
  },
  notFound: {
    heading: 'Halaman tidak ditemukan',
    text: 'Alamat tersebut mungkin keliru, atau halamannya telah dipindahkan.',
    home: 'Kembali ke beranda',
  },
} satisfies LocaleStrings
