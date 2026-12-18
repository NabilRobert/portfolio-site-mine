---
title: "agent-eval-harness: apakah agen masih berfungsi?"
pitch: "Menilai asisten AI pada serangkaian tugas tetap, dan menghentikan perubahan yang membuatnya lebih buruk."
summary: Mengukur kinerja agen dan menggagalkan CI apabila suatu perubahan menurunkannya.
category: portfolio
order: 4
status: ci
stack: Python · Inspect AI · statistik
links:
  - { label: Repositori, href: "https://github.com/NabilRobert/agent-eval-harness", primary: true }
  - { label: Hasil, href: "https://github.com/NabilRobert/agent-eval-harness/blob/main/RESULTS.md" }
screenshots:
  - src: loop.svg
    alt: "Diagram lingkaran evaluasi dalam tujuh langkah: tulis tugasnya (40 soal basis data, 17 tugas berkas); jalankan agen, setiap tugas lima kali; nilai setiap jawaban secara otomatis dan ketat; ubah satu hal (satu baris prompt, sebuah alat, modelnya, batas pesan); bandingkan dengan baseline, dengan interval 95%; gerbang regresi menggagalkan build bila seluruh interval di bawah nol atau tugas yang selalu lolos kini selalu gagal; terbitkan yang tertangkap dan yang terlewat. Panah putus-putus kembali dari langkah terakhir ke perubahan berikutnya."
    caption: "Lingkaran evaluasi"
    description: "Cara harness ini dipakai. Tugasnya tetap, sehingga skor sebelum dan sesudah perubahan bisa dibandingkan. Setiap tugas dijalankan lima kali, karena agen tidak selalu menjawab sama, dan gerbang memperhitungkan variasi itu sebelum menyebut sebuah perubahan sebagai penurunan. Hasilnya lalu diterbitkan utuh: grafik berikutnya menunjukkan delapan perbandingan gerbang, termasuk tiga penurunan kecil yang terlewat."
  - src: gate-chart.svg
    alt: "Grafik delapan perbandingan pada gerbang regresi. Pada suite basis data, menjalankan agen yang sama dua kali mengubah tingkat kelulusan ketat sebesar +0,5 poin; penghapusan alat skema (−3,0), peralihan ke model yang lebih kecil (−4,5), dan penghapusan satu baris dari prompt (−2,5) diharapkan ditandai, tetapi tidak ada yang ditandai. Pada suite sistem berkas, pengulangan eksekusi tidak mengubah apa pun (±0,0), dan tiga perubahan ditandai sebagai regresi: penghapusan alat penemuan (−61,2), pemangkasan batas pesan dari 20 menjadi 12 (−20,0), dan peralihan ke model yang lebih kecil (−20,0)."
    caption: "Gerbang regresi"
    description: "Setiap baris membandingkan satu versi agen dengan versi dasarnya pada tugas yang sama, dengan lima percobaan per tugas. Titiknya menunjukkan seberapa jauh proporsi tugas yang lulus dengan penilaian ketat berubah, dan batang di sekitarnya adalah interval 95%, yaitu rentang yang kemungkinan besar memuat perubahan sebenarnya. Gerbang ini menandai regresi apabila seluruh rentang tersebut berada di bawah nol, atau apabila tugas yang sebelumnya selalu lulus kini selalu gagal, sehingga variasi biasa antar-eksekusi tidak disalahartikan sebagai penurunan. Kedua baris A/A menjalankan agen yang sama dua kali tanpa perubahan apa pun, sehingga jawaban yang jujur adalah “tidak ada perbedaan”: +0,5 pada suite basis data hanyalah satu kelulusan tambahan dari 200 percobaan, fluktuasi yang wajar karena kebetulan, dan gerbang dengan tepat tidak menandai keduanya. Pada suite sistem berkas, kedua kerusakan yang dicatat sebelumnya terdeteksi, dan model yang lebih kecil juga ditandai. Pada suite basis data, tiga penurunan kecil sebesar 2,5 hingga 4,5 poin diharapkan ditandai tetapi tidak, karena intervalnya masih melewati nol. Proyek ini memublikasikannya sebagai pembuktian yang tidak berhasil alih-alih menyembunyikannya; untuk model yang lebih kecil, pemeriksaan lanjutan dengan percobaan baru pada tugas-tugas yang menurun kemudian memastikan adanya regresi."
    terms:
      - { term: "Suite", meaning: "Sekumpulan tugas tetap yang jawabannya sudah diketahui. Suite basis data berisi 40 pertanyaan tentang Pagila, basis data latihan milik sebuah toko penyewaan DVD fiktif, yang dijawab melalui MCP-backbone. Suite sistem berkas berisi 17 tugas untuk menemukan informasi di dalam berkas-berkas sebuah proyek perangkat lunak fiktif." }
      - { term: "Percobaan", meaning: "Satu kali upaya menyelesaikan satu tugas. Setiap tugas dicoba lima kali, karena agen AI tidak selalu memberikan jawaban yang sama." }
      - { term: "Tingkat kelulusan ketat", meaning: "Proporsi percobaan yang jawabannya sepenuhnya benar. Pada suite basis data, baris yang dikembalikan harus sama persis dengan yang diharapkan; pada suite sistem berkas, jawaban harus memuat setiap nilai yang diharapkan." }
      - { term: "Versi dasar dan kandidat", meaning: "Setiap baris membandingkan agen apa adanya (versi dasar) dengan salinannya yang diberi satu perubahan yang disengaja (kandidat)." }
      - { term: "Titik: perubahan, dalam poin", meaning: "Seberapa jauh tingkat kelulusan ketat kandidat bergeser dari versi dasarnya, dalam poin persentase. −20,0 berarti dari setiap 100 percobaan, 20 lebih sedikit yang lulus." }
      - { term: "Batang: interval 95%", meaning: "Rentang yang kemungkinan besar memuat perubahan sebenarnya, dengan memperhitungkan faktor kebetulan. Makin lebar batangnya, makin rendah tingkat kepastiannya." }
      - { term: "Garis nol", meaning: "Tidak ada perubahan. Batang yang seluruhnya berada di kiri garis ini menunjukkan penurunan yang terlalu besar untuk dianggap kebetulan." }
      - { term: "A/A", meaning: "Agen yang sama dijalankan dua kali tanpa perubahan apa pun. Perbedaan sebenarnya adalah nol, sehingga setiap perubahan yang terukur di sini hanyalah kebetulan: pada suite basis data, +0,5 poin berarti satu percobaan lulus lebih banyak dari 200 (192 dibanding 191). Hasil ini baik bukan karena skornya naik, melainkan karena gerbang dengan tepat tidak membunyikan alarm: intervalnya, −3,0 hingga +4,5, mencakup nol." }
      - { term: "Ditandai", meaning: "Gerbang menilai kandidat lebih buruk. Dalam integrasi berkelanjutan, build akan gagal." }
      - { term: "✓ dan ✗", meaning: "Apakah gerbang memutuskan dengan tepat. ✓: gerbang tetap diam ketika tidak ada yang berubah, atau mendeteksi perubahan yang sengaja dibuat untuk memperburuk agen (dicatat sebelum eksekusi). ✗: gerbang melewatkan perubahan semacam itu." }
      - { term: "Alat skema, alat penemuan", meaning: "Alat yang digunakan agen untuk mengenali situasinya sebelum menjawab, yaitu tabel dan kolom basis data, atau berkas-berkas di dalam proyek." }
      - { term: "Batas pesan, model yang lebih kecil", meaning: "Batas pesan membatasi jumlah pesan yang dapat dipertukarkan agen dalam satu tugas. Model yang lebih kecil adalah gpt-5-nano, yang lebih murah daripada gpt-5-mini yang digunakan secara bawaan." }
---

Mengukur apakah suatu konfigurasi agen berfungsi, dan menggagalkan *continuous integration* (CI) apabila suatu perubahan menurunkan kinerjanya melebihi variasi antarpercobaan. Proyek ini dibangun di atas Inspect AI dan menambahkan gerbang regresi, penilaian ulang atas percobaan sebelumnya, serta pencatatan asal-usul (*provenance*).

- **Bukti:** hasil dipublikasikan dengan lima percobaan per tugas. Pada rangkaian uji basis data, `gpt-5-mini` memperoleh skor 191/200 dan 192/200 dalam dua percobaan terpisah, dengan biaya sekitar US$0,54 per percobaan.
- Gerbang ini mendeteksi regresi yang nyata (penurunan 61 poin ketika alat penelusuran berkas dihapus), dan tidak menandai agen yang sama yang dijalankan dua kali.
- **Keterbatasan yang diungkapkan secara terbuka:** pada rangkaian uji basis data, sistem ini tidak mendeteksi sebagian penurunan kecil yang disengaja. Hasil tersebut tetap dipublikasikan sebagai pembuktian yang tidak berhasil.

## Apa yang diukur

Agen di sini adalah model AI yang diberi instruksi dan seperangkat alat, yang digunakannya untuk menyelesaikan tugas secara mandiri. Harness ini menjalankan agen pada sekumpulan tugas tetap (suite), masing-masing lima kali, dan menilai setiap jawaban secara otomatis. Untuk memeriksa bahwa gerbangnya berfungsi, dibuat perubahan yang disengaja yang seharusnya memperburuk agen, seperti menghapus suatu alat atau beralih ke model yang lebih kecil, lalu setiap versi yang diubah dibandingkan dengan versi aslinya. Grafik di bawah menampilkan perbandingan tersebut, dengan keterangan di sampingnya.
