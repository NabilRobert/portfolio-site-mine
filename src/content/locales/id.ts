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
    lead: 'Saya Nabil, seorang AI fullstack engineer. Saya membangun sistem AI yang bisa dipercaya, dan saya menunjukkan bukti bahwa sistem itu bekerja, termasuk di bagian yang belum berhasil.',
    experience:
      'Saya belajar ilmu ekonomi dan memulai karier di analisis data, lalu beralih ke pengembangan frontend dan full-stack. Saya mulai belajar AI pada Agustus 2025, di hari pertama saya bekerja sebagai frontend developer di sebuah startup teknologi, dan sejak Januari 2026 saya memegang produk dan rekayasa untuk integrasi AI di sebuah startup perangkat lunak AI.',
    why: 'Saya suka membangun sesuatu, dan karena itulah saya menjadi AI engineer: saya senang membuat sesuatu bekerja, lalu menunjukkan bahwa ia memang bekerja.',
    facts: {
      skills: {
        label: 'Yang saya kerjakan',
        text: 'Server MCP · evaluasi agen (Inspect AI) · agen AI (PydanticAI) · retrieval (RAG) atas data sendiri, dengan SQL dan pencarian vektor (pgvector), di balik alat MCP · pertahanan terhadap prompt injection · tracing OpenTelemetry · Python dan FastAPI · Vue 3 dan TypeScript · product thinking: alur kerja pengguna dan spesifikasi.',
      },
      location: {
        label: 'Berdomisili di',
        text: 'Jakarta, Indonesia. Terbuka untuk kerja jarak jauh maupun pindah domisili.',
      },
      languages: { label: 'Bahasa', text: 'Indonesia (bahasa ibu), Inggris (IELTS 7,5), dan Jepang (tingkat N4).' },
      seeking: {
        label: 'Mencari',
        text: 'Peran AI engineering, penuh waktu atau kontrak, dengan pemberitahuan satu bulan.',
      },
    },
    proofHeading: 'Yang bisa saya tunjukkan',
    proof: {
      'mcp-backbone':
        '29 dari 30 pertanyaan basis data dijawab benar oleh AI melalui server basis data saya, dengan penilaian ketat.',
      'mcp-security-gateway':
        'Dengan penyaringan gateway saya aktif, serangan tertanam pada agen uji yang menuruti apa pun yang dibacanya turun dari 12 dari 12 yang berhasil menjadi 5 dari 12.',
      pitstop: 'Alur kerja agen yang berjalan tanpa diawasi selama sekitar sebelas minggu, dengan data iklan sintetis.',
      yosan:
        'Pada asisten keuangan yang masih saya bangun, uji offline 32 pertanyaan yang masing-masing ditanyakan tiga kali, dengan model yang dipakainya saat itu, menjawab benar 81 dari 81 jawaban yang bisa diperiksa, dan ke-96 jawaban hanya mengutip catatan dari alat. Data sintetis.',
    },
  },
  approach: {
    heading: 'Cara saya memandang AI',
    motto: 'AI mengusulkan, kode memutuskan.',
    lines: {
      strong: 'AI kuat dalam membaca teks yang berantakan, membuat draf, dan memilih apa yang perlu dicari.',
      weak: 'AI lemah dalam angka yang tepat, dalam menyadari kapan ia salah, dan dalam menolak instruksi yang tersembunyi di teks yang dibacanya.',
      rule: 'Jadi saya membiarkan AI mengusulkan dan kode yang memutuskan: kode memeriksa kueri, membaca nominal, menyaring masukan, dan mencocokkan jawaban dengan sumbernya.',
      codeFirst:
        'Saya juga tahu di mana AI sama sekali tidak diperlukan. Di Yosan, aturanlah yang membaca nominal, pertanyaan dalam bahasa lain ditolak sebelum model berjalan, router di kode menjawab saran, rahasia, dan pertanyaan di luar topik dengan balasan tetap, pertanyaan yang sama dengan data yang tidak berubah dijawab dari cache, dan empat penilai tetap memeriksa setiap jawaban, sehingga model hanya berjalan di bagian yang tidak bisa dikerjakan kode.',
      measure: 'Lalu saya mengukurnya, dan saya menerbitkan bagian yang belum berhasil, bukan hanya yang berhasil.',
    },
    workflow: {
      line: 'Saya juga merancang pengalaman di sekitar AI. Saya mulai dari alur kerja orangnya, lalu merencanakan apa yang ditanyakan AI, apa yang dikonfirmasi orangnya, apa yang ditolak AI, dan apa yang terjadi saat AI salah.',
      examples: {
        yosan:
          'Tidak ada yang disimpan sampai orangnya mengonfirmasi, sebuah panel menyebutkan apa yang dijawab dan ditolak Yosan, dan pesan yang tampak seperti nomor kartu ditolak dan tidak pernah disimpan.',
        pitstop:
          'Saran tetap saran: tidak ada yang diterapkan ke akun secara otomatis, dan “Why this?” menelusuri setiap bagian dari draf ke kritik hingga teks yang disetujui.',
        juku: 'Pelajar bisa melihat setiap catatan yang disimpan AI tentang mereka, beserta buktinya, lalu menghapusnya atau menandainya salah.',
      },
    },
    partsHeading:
      'Fitur AI lebih dari sekadar prompt. Inilah bagian-bagiannya, dan saya sudah membangun serta menguji masing-masing.',
    parts: {
      'mcp-backbone': {
        part: 'Apa yang bisa dijangkau AI',
        line: 'AI bisa menulis kueri yang mengubah data. Hanya kueri tunggal baca-saja yang diizinkan, dan login basis datanya tidak bisa menulis, jadi cacat pada pemeriksaannya pun tidak bisa mengubah apa pun.',
      },
      'mcp-security-gateway': {
        part: 'Siapa boleh memakai alat apa',
        line: 'Teks yang dikembalikan alat bisa membawa instruksi yang akan diikuti AI. Gateway memeriksa siapa boleh memanggil setiap alat, mencatat setiap panggilan, dan menyaring yang kembali. Gateway menangkap sekitar separuh serangan yang belum pernah dilihatnya, dan hal itu disebutkan terbuka.',
      },
      'agent-eval-harness': {
        part: 'Apakah masih bekerja',
        line: 'Kualitas AI bisa turun setelah sebuah perubahan tanpa ada yang sadar. Harness menilainya pada tugas tetap dan menggagalkan build saat penurunannya lebih besar dari variasi biasa antar-jalannya. Halamannya menggambarkan seluruh lingkarannya.',
      },
      'agent-observability': {
        part: 'Apa yang terjadi, dan berapa biayanya',
        line: 'Jalannya AI sulit dilihat isinya. Satu trace mengikuti permintaan melalui setiap sistem yang dilaluinya, dengan waktu dan biaya tiap langkah.',
      },
      pitstop: {
        part: 'Sistem agen yang beroperasi',
        line: 'Model bisa terdengar yakin meski buktinya lemah. Agen kritikus terpisah memeriksa setiap bagian laporan dari bukti lemah dan klaim berlebihan, dan mengembalikannya bila kurang.',
      },
      yosan: {
        part: 'Produk di atasnya',
        line: 'Model bisa salah angka. Aturan, bukan model, yang membaca nominal. Jawabannya berasal dari retrieval atas data orang itu sendiri: SQL atas catatannya dan pencarian vektor atas halaman bantuan, di balik alat MCP, dan sebuah pemeriksaan memastikan setiap catatan yang dikutip berasal dari alat itu.',
      },
      'systems-monitoring': {
        part: 'Menjaganya tetap berjalan',
        line: 'Masalah muncul saat tidak ada yang mengawasi. Peringatan sampai ke ponsel beserta panduan penanganannya; berjalan di server sejak 6 November 2026.',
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
