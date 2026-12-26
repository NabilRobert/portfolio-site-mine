---
title: "agent-observability: satu trace untuk seluruh proyek agen"
pitch: "Menunjukkan setiap langkah yang dilalui satu request AI, berapa lama, dan berapa biayanya."
summary: Menelusuri satu request agen AI melalui setiap sistem yang dilaluinya, beserta waktu dan biaya setiap langkah, dalam satu viewer kecil yang di-hosting sendiri.
category: portfolio
order: 5
status: live
stack: Python · OpenTelemetry · Jaeger · Docker
coverAlt: "Ilustrasi sebuah trace yang digambarkan sebagai susunan batang bertingkat, masing-masing tersusun di bawah langkah yang memanggilnya, di bawah kata “Trace”, dengan keterangan “+0.39 ms per call” (tambahan 0,39 ms per panggilan) dan kata “Observability” di bagian bawah."
links:
  - { label: Repositori, href: "https://github.com/NabilRobert/agent-observability", primary: true }
  - { label: Pengukuran overhead, href: "https://github.com/NabilRobert/agent-observability/blob/main/docs/mcp-backbone-overhead.md" }
  - { label: Pemeriksaan end-to-end, href: "https://github.com/NabilRobert/agent-observability/blob/main/e2e/check.py" }
screenshots:
  - src: trace-end-to-end.webp
    alt: "Trace viewer Jaeger yang menampilkan satu sampel evaluasi dari agent-eval-harness sebagai satu trace: 36 span dalam 2,0 detik, di tiga layanan. Di bawah sampel dan agennya (biru), setiap panggilan MCP masuk ke gateway keamanan (oranye), yang tahapnya adalah rate limit, kebijakan, audit, penerusan, deteksi, dan audit; di dalam penerusan, panggilan itu mencapai MCP-backbone (ungu), yang tahapnya adalah autentikasi, rate limit, validasi, perkiraan biaya, eksekusi, dan audit, tiga yang terakhir ditandai sebagai langkah database."
    caption: "Satu request, dari ujung ke ujung"
    description: "Salah satu sampel evaluasi harness, dijalankan secara langsung: agen ditanya berapa banyak film dalam database contoh penyewaan film, lalu menjawab melalui gateway keamanan MCP dan MCP-backbone. Harness menilai jawabannya lulus. Seluruh request menjadi satu trace yang melintasi tiga program terpisah: sampel dan agen harness berwarna biru, gateway berwarna oranye, dan MCP-backbone berwarna ungu. Setiap panggilan MCP berada di dalam langkah \"penerusan\" milik gateway, dan tahap-tahap MCP-backbone sendiri berada di dalamnya, hingga langkah-langkah yang menyentuh database. Dibaca ke samping, trace ini menunjukkan ke mana waktunya habis: panggilan pertama, mendaftar tabel, memakan 0,9 detik, separuhnya di MCP-backbone dan sebagian besar sisanya jeda sekali saja di gateway setelah MCP-backbone menjawab; query-nya sendiri memakan 0,16 detik dari awal hingga akhir. Agen di sini mengikuti skrip, sehingga tidak ada model AI yang dipanggil dan eksekusinya tanpa biaya."
    terms:
      - { term: "Ujung ke ujung", meaning: "Dari agen yang bertanya, melalui setiap program di antaranya, hingga database yang menjawab." }
      - { term: "agent-eval-harness", meaning: "Proyek evaluasi agen dalam portofolio ini. Di sini, proyek ini menyediakan agen dan menilai jawabannya." }
      - { term: "Gateway keamanan MCP", meaning: "Gateway dalam portofolio ini yang berada di antara agen dan server MCP, memeriksa izin dan memindai apa yang dikembalikan." }
      - { term: "Biru, oranye, dan ungu", meaning: "Tiga programnya: harness (biru), gateway (oranye), dan MCP-backbone (ungu)." }
      - { term: "Langkah database", meaning: "Tahap-tahap yang ditandai ikon database: memperkirakan biaya query, menjalankannya, dan menulis catatan audit." }
      - { term: "2,0 dtk, 36 span", meaning: "Lama seluruh sampel berlangsung dan jumlah langkahnya." }
  - src: trace-mcp-backbone.webp
    alt: "Trace viewer Jaeger yang menampilkan satu request dari agen demo ke MCP-backbone: 19 span selama 189 milidetik, dalam dua layanan. Langkah agen berwarna biru dan langkah server berwarna oranye. Tool call pertama melewati autentikasi, rate limiting, validasi, pemeriksaan biaya, eksekusi, dan audit; pemanggilan kedua berhenti di validasi, ditandai ikon error merah, lalu diaudit."
    caption: "Satu request, dua proses"
    description: "Sebuah agen demo kecil memanggil tool query MCP-backbone dua kali, dan seluruh pertukaran itu tampil sebagai satu trace. Langkah agen berwarna biru dan langkah server berwarna oranye: konteks trace dibawa di dalam setiap request MCP, sehingga span server tersusun di bawah panggilan agen meskipun berjalan di proses yang berbeda. Di dalam panggilan pertama, tahap-tahap server tampil berurutan, yaitu autentikasi, rate limiting, validasi, pemeriksaan biaya, eksekusi, dan audit, masing-masing dengan lamanya. Panggilan kedua adalah DELETE yang ditolak: panggilan itu berhenti di validasi, ditandai ikon error merah, dan tahap audit tetap mencatat penolakannya. Tidak ada teks SQL yang dicatat di span mana pun."
    terms:
      - { term: "Trace", meaning: "Catatan satu request melalui setiap sistem yang dilaluinya." }
      - { term: "Span", meaning: "Satu langkah dalam trace, dengan waktu mulai dan durasinya, tersusun di bawah langkah yang memanggilnya." }
      - { term: "Biru dan oranye", meaning: "Dua layanan: agen demo (biru) dan MCP-backbone (oranye)." }
      - { term: "Batang", meaning: "Kapan setiap langkah berjalan dalam request, dan berapa lama." }
      - { term: "Ikon merah", meaning: "Langkah tempat terjadinya error: di sini, query yang ditolak." }
      - { term: "189 ms, 19 span", meaning: "Lama seluruh request, dan jumlah langkahnya." }
      - { term: "Jaeger", meaning: "Trace viewer open source yang digunakan di sini, berjalan dalam container kecil." }
  - src: trace-pitstop-replay.webp
    alt: "Trace viewer Jaeger yang menampilkan eksekusi harian Pitstop tanggal 6 Oktober yang diputar ulang: 29 span selama 2,4 menit. Setelah sinkronisasi data dan penyusunan konteks, analisis Anna ditinjau Ciri, direvisi sekali, lalu disetujui; rekomendasi Rico juga direvisi sekali lalu disetujui; ringkasan Sammy disetujui pada tinjauan pertamanya. Setiap panggilan model menjadi span tersendiri, berlabel model yang digunakan."
    caption: "Satu eksekusi Pitstop, diputar ulang"
    description: "Salah satu eksekusi harian Pitstop, dari 6 Oktober, disusun kembali dari catatannya dengan waktu aslinya. Trace ini dibaca dari atas ke bawah seperti pipeline-nya sendiri: sinkronisasi data dan penyusunan konteks, lalu analisis Anna, tinjauan Ciri, revisi, dan tinjauan kedua sebelum disetujui. Rekomendasi Rico melalui jalur yang sama, dan ringkasan Sammy disetujui pada tinjauan pertamanya. Setiap panggilan ke model bahasa menjadi span tersendiri, berlabel model yang digunakannya. Seluruh eksekusi berlangsung 2,4 menit, dan sebagian besar waktunya dihabiskan untuk menunggu panggilan model."
    terms:
      - { term: "Diputar ulang", meaning: "Disusun kembali dari catatan Pitstop yang tersimpan setelah kejadiannya, bukan dilacak secara langsung, dengan waktu mulai dan durasi asli setiap langkah." }
      - { term: "invoke_workflow, invoke_agent", meaning: "Nama standar untuk satu eksekusi pipeline secara utuh dan untuk pekerjaan satu agen di dalamnya." }
      - { term: "chat", meaning: "Satu panggilan ke model bahasa." }
      - { term: "Revise, Approve", meaning: "Keputusan agen pengkritik, yang dicatat sebagai langkah tersendiri." }
      - { term: "2,4m, 29 span", meaning: "Lama eksekusi, dan jumlah langkahnya." }
  - src: trace-model-call.webp
    alt: "Trace viewer Jaeger dengan satu panggilan model dari eksekusi Pitstop yang diputar ulang dibuka: panggilan selama 27,4 detik, dengan atribut seperti biayanya (agentobs.cost.usd = 0.010699) dan jenis operasinya (chat), serta detail resource yang menunjukkan bahwa trace ini diputar ulang dari backup bernama."
    caption: "Di dalam satu panggilan model"
    description: "Membuka satu panggilan model menampilkan rinciannya: berapa lama panggilan itu berlangsung dan kapan dimulai dalam eksekusi, serta atribut seperti biayanya dalam dolar AS, jenis operasinya, dan jenis output-nya. Baris resource mencatat bahwa trace ini diputar ulang, dan dari backup yang mana. Teks prompt dan respons tidak disimpan di dalam trace."
    terms:
      - { term: "Atribut", meaning: "Keterangan yang melekat pada sebuah span, seperti biaya dan jenis operasinya." }
      - { term: "agentobs.cost.usd", meaning: "Biaya panggilan dalam dolar AS: di sini, sekitar satu sen." }
      - { term: "gen_ai.*", meaning: "Atribut yang ditetapkan oleh konvensi OpenTelemetry untuk sistem AI, yang dapat dibaca oleh viewer apa pun yang kompatibel." }
      - { term: "Resource", meaning: "Keterangan tentang asal trace: di sini, replay dari backup bernama." }
      - { term: "Tab GenAI", meaning: "Tampilan yang mengelompokkan rincian panggilan model yang khusus terkait AI." }
  - src: trace-harness-replay.webp
    alt: "Trace viewer Jaeger yang menampilkan satu sampel evaluasi dari agent-eval-harness, diputar ulang dari log-nya: 15 span dalam 11,8 detik. Di bawah sampel terdapat solver dan agen; di bawah agen, empat panggilan model selama 3,3, 4,2, 3,1, dan 0,9 detik berselang-seling dengan empat tool call: mendaftar tabel, melihat struktur satu tabel, menjalankan query (masing-masing 50 hingga 100 milidetik), dan menyerahkan jawaban."
    caption: "Satu sampel evaluasi, diputar ulang"
    description: "Salah satu sampel evaluasi harness: agen AI menjawab pertanyaan tentang database contoh penyewaan film melalui tool-tool MCP-backbone, direkam saat eksekusi nyata dan diputar ulang dari log harness dengan waktu aslinya. Trace-nya mempertahankan struktur yang dicatat oleh kerangka evaluasinya: sampel, lalu solver dan agen, lalu setiap panggilan model dan setiap tool call. Dibaca ke samping, trace ini menunjukkan ke mana waktunya habis: dari 11,8 detik, empat panggilan ke model AI memakan 11,5 detik, sedangkan tiga tool database masing-masing 50 hingga 100 milidetik dan penyerahan jawaban kurang dari satu milidetik. Setiap panggilan model memuat jumlah token dan biayanya sendiri, dan replay-nya diperiksa agar jumlahnya sesuai dengan total yang dicatat harness."
    terms:
      - { term: "agent-eval-harness", meaning: "Proyek evaluasi agen dalam portofolio ini: menjalankan agen pada kumpulan tugas yang tetap dan menilai hasilnya." }
      - { term: "Sampel", meaning: "Satu tugas yang dicoba satu kali oleh agen. 20 eksekusi harness yang dipublikasikan saat itu memuat 1.777 sampel, dan semuanya diputar ulang." }
      - { term: "Diputar ulang", meaning: "Disusun kembali menjadi trace dari log eksekusi yang tersimpan, dengan waktu yang tercatat, tanpa menjalankannya lagi, sehingga tanpa biaya." }
      - { term: "Panggilan model", meaning: "Satu request ke model AI, beserta jumlah token dan biayanya." }
      - { term: "Tool call", meaning: "Satu penggunaan tool, misalnya menjalankan query; ditandai dengan ikon kunci pas." }
      - { term: "11,8 dtk, 15 span", meaning: "Lama sampel berlangsung dan jumlah langkahnya." }
---
Penelusuran (tracing) untuk proyek-proyek lainnya. Setiap proyek mengirimkan trace OpenTelemetry, yang mengikuti konvensi standar untuk sistem AI, ke satu viewer kecil yang di-hosting sendiri (Jaeger), sehingga satu request agen dapat diikuti dari agen, melalui server MCP, hingga ke database, beserta waktu dan biaya setiap langkah.

- **Ujung ke ujung:** satu sampel evaluasi dari harness diikuti sebagai satu trace, dari agen, melalui gateway keamanan MCP dan MCP-backbone, hingga ke database: 36 span dari tiga layanan, dan harness menilai jawabannya lulus. Pemeriksaan otomatis memastikan trace itu memiliki satu titik awal, tidak kehilangan langkah di antara layanan, dan mencapai database melalui setiap layanan secara berurutan.
- **Sumber-sumbernya:**
  - MCP-backbone dan gateway, yang dilacak secara langsung dengan satu span untuk setiap tahap dari setiap tool call;
  - harness evaluasi, yang dilacak secara langsung (satu span per sampel dan per agen), serta 20 eksekusi yang dipublikasikannya saat itu (1.777 sampel evaluasi, 7.068 panggilan nyata ke model AI) yang diputar ulang dari log-nya, dengan jumlah token dan biaya untuk setiap panggilan model;
  - Pitstop, yang 62 eksekusi terlacaknya (653 langkah; 8 di antaranya eksekusi harian, sisanya eksekusi backup dan kata kunci) diputar ulang dari backup dengan waktu aslinya.
- **Bukti:**
  - Penelusuran menambah 0,39 ms pada tool call MCP-backbone di nilai mediannya (1,4%), tanpa perbedaan yang terdeteksi pada 5% dan 1% pemanggilan yang paling lambat.
  - Replay-nya setia: setiap langkah yang tercatat muncul satu kali, dengan induk, waktu mulai, dan durasi yang sama, dan biaya serta jumlah token panggilan model sesuai dengan total yang tercatat pada setiap eksekusi. Ke-62 eksekusi Pitstop dan ke-1.777 sampel harness lolos pemeriksaan.
  - Tanpa isi secara bawaan: teks SQL, prompt, respons, dan argumen tool tidak dicatat kecuali diaktifkan, dan hal ini diuji.
  - Penelusuran tidak dapat merugikan sistem yang dilacak: saat viewer mati, pemanggilan tetap berhasil, dan proses penghentian menunggu paling lama dua detik.
  - Viewer-nya tetap kecil: 79 MiB dari batas 256 MB, dengan seluruh data replay dimuat.
- **Temuan dari trace:**
  - Di MCP-backbone, langkah paling lambat dalam tool call ternyata bukan query-nya, melainkan autentikasi: driver database memeriksa ulang tipe satu kolom pada setiap koneksi baru. Mengubah tipe kolom tersebut memangkas sekitar 8,5 ms dari setiap pemanggilan.
  - Di gateway, pemeriksaan ujung ke ujung menunjukkan bahwa span terakhirnya hilang setiap kali gateway dihentikan dengan cara yang biasa dipakai di server: server web yang menjalankannya mengakhiri proses sebelum gateway sempat mengirimkannya. Kini gateway berhenti dengan benar.
- **Perubahan di tengah jalan:** semula viewer dirancang untuk menyimpan trace di disk. Saat eksekusi harness dimuat, penggunaan memori storage itu mencapai 532 MiB, melampaui batas viewer sebesar 256 MB, sehingga kini viewer menyimpan trace di memori, dan data yang sama hanya memerlukan 79 MiB. Data hilang saat viewer dimulai ulang, tetapi replay mengisinya kembali dalam hitungan detik.
- **Berjalan secara privat:** viewer kini berjalan di server bersama, dengan tracing langsung MCP-backbone yang sudah aktif. Viewer ini tidak memiliki alamat publik dan hanya dapat diakses melalui terowongan privat, sehingga halaman ini tidak menautkannya. Screenshot di bawah berasal dari viewer yang sama yang dijalankan secara lokal, tanpa biaya penggunaan model.

## Apa yang ditunjukkan sebuah trace

Trace adalah catatan satu request saat melewati suatu sistem: setiap langkah menjadi sebuah span, dengan waktu mulai dan durasinya, tersusun di bawah langkah yang memanggilnya. Di sini, sebuah span juga dapat memuat jumlah token dan biaya dari panggilan model AI. Dibaca dari atas ke bawah, trace menunjukkan apa yang terjadi secara berurutan; dibaca ke samping, trace menunjukkan ke mana waktunya habis.
