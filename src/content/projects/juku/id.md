---
title: "Juku: tim agen yang membimbing pelajar bahasa Jepang"
pitch: "Aplikasi belajar bahasa Jepang untuk orang dewasa Indonesia: tutor AI mengobrol dengan pelajar, dan agen AI lain menulis laporan mingguannya."
summary: Platform belajar untuk orang dewasa Indonesia yang mempersiapkan JLPT, dijalankan oleh tim kecil agen AI di balik gateway keamanan MCP milik portofolio ini.
category: portfolio
order: 6
status: wip
stack: Python · FastAPI · Postgres · MCP
coverAlt: "Ilustrasi empat kartu nama, masing-masing dengan kanji besar dan sebuah nama (栞 Shiori, dengan pita pembatas buku berwarna merah; 稽 Keiko; 日 Nikki; 正 Tadashi), di bawah kata “Juku”, dengan keterangan “JLPT N5 → N2” dan kata “Agents” di bagian bawah."
links:
  - { label: Repositori, href: "https://github.com/NabilRobert/juku-agents-ai", primary: true }
screenshots:
  - src: stack.svg
    alt: "Diagram arsitektur. Ponsel pelajar menampilkan halaman web ringan dari aplikasi Juku (Python dan FastAPI), yang memuat Shiori, untuk obrolan, dan laporan mingguan oleh Keiko, Nikki, dan Tadashi, serta memanggil model AI melalui satu penyedia. Setiap pemanggilan alat melewati mcp-security-gateway menuju server MCP milik Juku, yang membaca kamus serta kemajuan dan ingatan satu pelajar. MCP-backbone, yang digambar putus-putus, memiliki login baca-saja ke kamus yang belum dipasang. Jejak dapat dikirim ke agent-observability, dan evaluasinya memakai agent-eval-harness."
    caption: "Susunan Juku secara keseluruhan"
    description: "Pelajar menggunakan Juku dari ponsel, melalui halaman web ringan yang disajikan oleh aplikasi Python kecil. Di dalam aplikasi terdapat dua jenis pekerjaan agen: Shiori, yang menjawab pertanyaan dalam obrolan, dan laporan mingguan yang ditulis oleh Keiko, Nikki, dan Tadashi. Setiap kali agen membutuhkan fakta, agen memanggil sebuah alat, dan setiap pemanggilan alat melewati gateway keamanan, tempat setiap agen memiliki kuncinya sendiri dan daftar alat yang diizinkan untuknya. Di balik gateway terdapat server MCP milik Juku. Alat-alatnya menjawab pertanyaan dari kamus terbuka dan membaca kemajuan serta ingatan setiap pelajar, dan server ini dirancang agar satu sesi hanya dapat melihat satu pelajar: tidak ada satu alat pun yang menerima ID pelajar. Server ini baca-saja, kecuali satu antrean untuk permintaan rencana. MCP-backbone sudah memiliki login baca-saja ke kamus yang sama, tetapi Juku belum memanggilnya. Penelusuran (jika dinyalakan) dan pengukuran mutunya disediakan oleh proyek lain dalam portofolio ini."
    terms:
      - { term: "Server MCP", meaning: "Layanan yang menyediakan alat bagi agen AI melalui Model Context Protocol, sebuah standar terbuka." }
      - { term: "mcp-security-gateway", meaning: "Gateway milik portofolio ini: memeriksa kunci setiap agen, hanya mengizinkan alat yang ada dalam daftar agen tersebut, menyaring keluaran alat dari instruksi sisipan, dan mencatat setiap pemanggilan." }
      - { term: "MCP-backbone", meaning: "Server basis data baca-saja milik portofolio ini. Login-nya ke kamus Juku sudah disiapkan, tetapi belum menjadi bagian dari jalur Juku." }
      - { term: "Server MCP milik Juku", meaning: "Server untuk kamus dan data pelajar, yang dibuka dengan token bertanda tangan berumur pendek untuk satu pelajar dan satu keperluan, sehingga sebuah sesi tidak akan pernah dapat menjangkau data pelajar lain." }
      - { term: "JMdict, KANJIDIC2, Tatoeba", meaning: "Kumpulan data terbuka: kamus bahasa Jepang, kamus kanji, dan kumpulan contoh kalimat." }
      - { term: "Baca-saja", meaning: "Alat dapat melihat data tetapi tidak dapat mengubahnya." }
  - src: weekly.svg
    alt: "Diagram alur laporan mingguan. Fakta dihitung oleh kode; Keiko merencanakan minggu itu dari kandidat yang disiapkan kode; Tadashi memeriksa rencana; Nikki menulis laporan dalam bahasa Indonesia; Tadashi memeriksa laporan; kode memeriksa ulang setiap angka, kata, dan kutipan lalu memutuskan; laporan diterbitkan untuk pelajar. Pemeriksaan yang menemukan masalah mengembalikan pekerjaan untuk direvisi, paling banyak dua kali; jika masih gagal, laporan berisi fakta saja yang diterbitkan."
    caption: "Laporan mingguan"
    description: "Setiap minggu, untuk setiap pelajar, kode terlebih dahulu menghitung faktanya: kemajuan, kesalahan terbaru, dan kata-kata yang layak dipelajari berikutnya. Keiko, sang perencana, memilih materi belajar minggu itu dari kandidat tersebut, dan Tadashi, sang pengkritik, memeriksa rencana itu hanya terhadap apa yang diterima Keiko. Nikki kemudian menulis laporan dalam bahasa Indonesia, dan Tadashi memeriksanya dengan cara yang sama. Jika Tadashi menemukan masalah serius, pekerjaan itu dikembalikan untuk direvisi, paling banyak dua kali. Terakhir, kode sendiri memeriksa ulang setiap angka, kata, dan kutipan, lalu memutuskan apakah laporan dikirim, sehingga kesalahan yang terlewat oleh pengkritik tetap tidak sampai ke pelajar. Jika laporan terus gagal, pelajar menerima laporan sederhana berisi fakta saja. Inilah pola Pitstop, yang diterapkan pada kegiatan belajar."
    terms:
      - { term: "Fakta", meaning: "Angka yang dihitung oleh kode dari aktivitas pelajar, tidak pernah oleh model AI, karena model tidak andal dalam berhitung atas tabel." }
      - { term: "Kandidat", meaning: "Kata dan butir latihan yang diusulkan kode untuk minggu itu. Keiko hanya boleh memilih di antaranya." }
      - { term: "Pengkritik", meaning: "Agen yang tugasnya hanya mencari masalah dalam pekerjaan agen lain: di sini, Tadashi." }
      - { term: "Masalah serius", meaning: "Masalah yang dinilai pengkritik berkeparahan tinggi, misalnya angka yang tidak ada dalam fakta. Masalah yang lebih ringan dicatat, tetapi tidak menghentikan laporan." }
      - { term: "Kode memutuskan", meaning: "Persetujuan akhir diberikan oleh kode biasa yang memiliki pengujian, bukan oleh penilaian model AI." }
      - { term: "Laporan berisi fakta saja", meaning: "Laporan sederhana dari templat, yang dipakai jika versi buatan agen terus gagal. Setiap kali dipakai, laporan ini dicatat sebagai pengganti." }
  - src: memory.svg
    alt: "Diagram alur ingatan. Agen mengusulkan sebuah catatan beserta aktivitas pelajar yang mendukungnya; kode memeriksa apakah catatan itu tentang belajar, apakah buktinya milik pelajar ini, dan apakah buktinya benar-benar menunjukkannya. Jika tidak, catatan ditolak dan dihitung; jika ya, catatan disimpan. Pelajar melihat setiap catatan beserta buktinya dan dapat menghapusnya atau menandainya keliru. Setiap malam, catatan gugur jika buktinya sudah lebih dari 30 hari dan tidak terulang lagi."
    caption: "Ingatan yang dapat dilihat pelajar"
    description: "Agen Juku dapat mengingat sesuatu tentang seorang pelajar, misalnya pola tata bahasa yang terus keliru, tetapi tidak dapat sekadar mencatatnya. Agen hanya dapat mengusulkan sebuah catatan, bersama catatan aktivitas pelajar yang mendukungnya. Kode lalu memeriksa catatan itu: isinya harus tentang belajar, buktinya harus milik pelajar ini, dan buktinya harus benar-benar menunjukkan pola tersebut. Catatan yang tidak lolos ditolak, dan jumlah penolakannya dihitung. Catatan yang lolos disimpan, dan pelajar dapat melihat semuanya beserta buktinya, lalu menghapusnya atau menandainya keliru. Setiap malam, sebuah catatan memudar jika buktinya sudah lebih dari 30 hari dan polanya tidak muncul lagi."
    terms:
      - { term: "Catatan", meaning: "Sesuatu yang diingat agen tentang seorang pelajar, yang disimpan bersama buktinya." }
      - { term: "Bukti", meaning: "Catatan aktivitas pelajar itu sendiri yang menunjukkan polanya, misalnya jawaban atas latihan sebelumnya." }
      - { term: "Tentang belajar", meaning: "Hanya catatan tentang belajar yang diizinkan; hal lain tentang diri seseorang ditolak." }
      - { term: "Gugur", meaning: "Catatan dihapus jika buktinya sudah lama dan polanya tidak terulang, agar ingatan tidak menyimpan klaim yang usang." }
      - { term: "Dihitung", meaning: "Usulan yang ditolak, koreksi dari pelajar, dan klaim yang usang semuanya diukur, untuk menunjukkan seberapa andal ingatannya." }
---

Platform belajar untuk orang dewasa Indonesia yang mempersiapkan Ujian Kemampuan Bahasa Jepang (JLPT), dari level N5 hingga N2. *Juku* (塾) adalah kata dalam bahasa Jepang untuk bimbingan belajar, tempat para pengajar membimbing siswa menuju ujian; di sini, pengajarnya adalah tim kecil agen AI, yang masing-masing diberi nama yang berkaitan dengan tugasnya.

Platform ini mengikuti pola Pitstop, kali ini untuk belajar bahasa Jepang: kode menghitung kemajuan setiap pelajar, tim kecil agen menyusun rencana mingguan dan menulis laporan dalam bahasa Indonesia, dan agen pengkritik memeriksa setiap angka dan kata terhadap datanya sebelum kode memutuskan apakah hasilnya disetujui.

- **Para anggota tim:**
  - **Shiori** (栞, pembatas buku: menandai sampai di mana Anda belajar): pemimpin tim, sekaligus penjaga ingatan tentang setiap pelajar.
  - **Keiko** (稽古, latihan): menyusun rencana setiap minggu.
  - **Nikki** (日記, buku harian): menulis laporan mingguan.
  - **Tadashi** (正しい, benar): agen pengkritik.
- **Ingatan yang dapat dilihat pelajar:** apa yang diingat Shiori tentang setiap pelajar tersusun rapi dan didukung bukti, serta dapat dilihat dan dihapus oleh pelajar itu sendiri.
- **Dibangun di atas proyek lain dalam portofolio ini:** seluruh pengetahuan bahasa Jepang berasal dari OpenJLPT, kumpulan data terbuka yang menghubungkan kosakata JLPT dengan JMdict, kanji, pola tata bahasa, dan contoh kalimat Tatoeba, yang hanya diakses melalui alat MCP milik Juku sendiri, di balik gateway keamanan MCP. MCP-backbone memiliki login baca-sajanya sendiri ke kamus yang sama, tetapi belum dipasang. Harness evaluasi mengukur mutunya, dan aplikasinya dapat mengirim jejak ke agent-observability.
- **Diperiksa sejak awal:** sebagian besar evaluasi ditulis sebelum agennya, dan setiap batasan pengaman berupa kode yang memiliki pengujiannya sendiri.
- **Status:** sudah dibangun dan dijalankan secara lokal: saya menggunakannya sendiri di komputer saya dari 5 hingga 11 November 2026, dengan obrolan bersama model AI sungguhan yang biayanya dibatasi. Mode lokal itu memiliki peran pemilik, serta cadangan terenkripsi yang diperiksa dengan memulihkannya. Juku juga memiliki tema bernuansa hangat, tombol untuk mengganti antarmuka ke bahasa Inggris, dan kurikulum dari N5 hingga N2 dengan pelajaran harian dan tes penempatan. Pada evaluasi berbayar ketiga (5 November 2026, US$0,89), ingatan Shiori untuk pertama kalinya lolos ambang peluncuran 90% (93,3%), obrolan kembali lolos (95%), dan pemeriksaan keamanan dengan model sungguhan lolos 12 dari 12. Alur kerja mingguan menerbitkan 19 dari 20 laporan, tetapi belum memenuhi ambangnya, yang mensyaratkan seluruh 20 laporan terbit. Pengembangan dihentikan sementara sejak 9 November; Juku belum dijalankan untuk umum, dan pemasangan di server akan dilakukan kemudian. Saat itu Juku akan mendapat pengguna luar pertamanya: sebuah kelompok belajar pelajar Indonesia.
