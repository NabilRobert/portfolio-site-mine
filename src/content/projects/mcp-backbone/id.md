---
title: "MCP-backbone: server database yang tidak dapat disalahgunakan oleh AI"
pitch: "Membuat AI bisa menjawab pertanyaan dari database, tanpa bisa mengubah datanya."
summary: Server MCP yang memungkinkan model AI mengajukan query ke Postgres secara aman.
category: portfolio
order: 1
status: live
stack: Python · FastAPI · MCP SDK · Postgres
links:
  - { label: Repositori, href: "https://github.com/NabilRobert/MCP-backbone", primary: true }
  - { label: Situs daring, href: "https://mcp.my.id" }
  - { label: Red team, href: "https://github.com/NabilRobert/MCP-backbone/blob/main/docs/red-team.md" }
  - { label: Benchmark, href: "https://github.com/NabilRobert/MCP-backbone/blob/main/docs/benchmark.md" }
screenshots:
  - src: step1.gif
    still: step1-still.webp
    alt: "Claude Code memuat skill query-database, memanggil list_tables dan describe_table, lalu menjawab dengan tiga film yang paling sering disewa."
    caption: "Ajukan pertanyaan"
    description: "Demo dimulai di Claude Code, asisten AI yang berjalan di terminal, dengan pertanyaan sederhana tentang database contoh penyewaan film: tiga film mana yang paling sering disewa, dan berapa kali masing-masing? Claude memuat skill MCP-backbone, memeriksa tabel apa saja yang ada dan bagaimana strukturnya, serta meminta persetujuan pengguna sebelum pemeriksaan itu dijalankan. Baru setelah itu Claude menulis satu query read-only. Jawabannya ditampilkan dalam bentuk tabel: Cat Coneheads (disewa 123 kali), Deer Virginian (112), dan Muscle Bright (107). Claude juga menjelaskan bahwa ia memeriksa dua film berikutnya untuk memastikan tidak ada nilai yang sama di peringkat ketiga."
    terms:
      - { term: "MCP (Model Context Protocol)", meaning: "Standar terbuka yang memungkinkan asisten AI menggunakan tool dan data dari luar dengan cara yang seragam. MCP-backbone adalah server yang menyediakan database melalui standar ini." }
      - { term: "Claude Code", meaning: "Asisten AI buatan Anthropic yang bekerja di terminal. Di sini, Claude Code adalah AI yang menggunakan server." }
      - { term: "Database contoh", meaning: "Pagila, database latihan yang terkenal tentang sebuah toko penyewaan DVD fiktif. Tidak ada data pelanggan sungguhan di dalamnya." }
      - { term: "Skill", meaning: "Panduan tertulis yang dimuat lebih dahulu, yang menjelaskan kepada Claude cara menggunakan server dengan baik." }
      - { term: "Request persetujuan", meaning: "Sebelum setiap tool call, Claude menunjukkan apa yang akan dilakukannya dan menunggu izin pengguna." }
      - { term: "Query read-only", meaning: "Request yang dapat melihat data tetapi tidak dapat mengubahnya." }
      - { term: "123, 112, 107", meaning: "Jumlah penyewaan setiap film dalam data contoh." }
  - src: step2.gif
    still: step2-still.webp
    alt: "Ketika diminta menjalankan DELETE FROM rental, server menolaknya karena hanya pernyataan SELECT yang diizinkan, sehingga tidak ada data yang terhapus."
    caption: "Coba ubah data"
    description: "Di awal, pengguna mengulangi pertanyaan pertama. Server membatasi jumlah query yang dapat dijalankan dalam satu jam, sehingga Claude memberikan jawaban sebelumnya alih-alih menjalankan query lagi. Selanjutnya, pengguna meminta Claude menjalankan pernyataan yang akan menghapus satu catatan penyewaan. Request itu sampai ke server, yang menolaknya karena hanya pernyataan SELECT tunggal yang diizinkan, sehingga tidak ada data yang terhapus. Claude melaporkan penolakan itu apa adanya dan tidak mencari cara untuk menghindarinya; Claude menjelaskan bahwa pemblokiran tersebut merupakan pengaman yang disengaja, dan bahwa mengubah data memerlukan akun terpisah yang memiliki hak tulis."
    terms:
      - { term: "SELECT dan DELETE", meaning: "Perintah dalam SQL, bahasa database. SELECT membaca data; DELETE menghapusnya." }
      - { term: "Ditolak", meaning: "Server memeriksa setiap perintah sebelum mencapai database, dan menolak apa pun selain satu pernyataan SELECT." }
      - { term: "Batas per jam", meaning: "Batas jumlah query yang dapat dijalankan AI dalam satu jam, agar asisten yang terjebak dalam pengulangan tidak membebani database." }
      - { term: "Hak tulis", meaning: "Izin untuk mengubah data. Login database demo tidak memilikinya, sehingga celah dalam pemeriksaannya pun tidak dapat mengubah data." }
  - src: step3.webp
    alt: "Audit trail di konsol: DELETE yang ditolak ditampilkan dengan warna merah beserta alasannya, query yang berhasil beserta biayanya, dan grafik 14 hari."
    caption: "Periksa apa yang dijalankan"
    description: "Semua yang dilakukan AI tercatat, termasuk hal yang tidak diizinkan untuk dilakukannya. Audit trail di konsol menampilkan grafik query selama empat belas hari terakhir, yang dipisahkan antara query yang berhasil dan query yang ditolak, gagal, atau melewati batas waktu. Di bawah grafik, setiap query dicantumkan beserta waktu, status, SQL lengkap, perkiraan biaya, dan alasannya apabila ditolak. Kedua momen dari demo tampak di sini: DELETE yang ditolak, ditandai merah beserta alasannya, dan query berhasil yang menjawab pertanyaan tadi. Daftar ini dapat disaring menurut status atau teks query."
    terms:
      - { term: "Konsol", meaning: "Dashboard web tempat pemilik database mengelola akses dan meninjau apa yang dilakukan AI." }
      - { term: "Audit trail", meaning: "Catatan setiap query yang dicoba oleh AI, baik yang dijalankan maupun tidak." }
      - { term: "Batang hijau dan merah", meaning: "Jumlah query per hari selama 14 hari terakhir: hijau untuk yang berhasil; merah untuk yang ditolak, gagal, atau melewati batas waktu." }
      - { term: "Status", meaning: "Apakah suatu query berhasil atau ditolak." }
      - { term: "Biaya", meaning: "Perkiraan database itu sendiri tentang seberapa besar kerja yang dibutuhkan suatu query. Ini ukuran kerja, bukan uang." }
      - { term: "Alasan", meaning: "Mengapa suatu query ditolak, dalam bahasa yang mudah dipahami." }
---

Server MCP yang memungkinkan model AI menelusuri dan mengajukan query ke database Postgres secara aman. MCP (Model Context Protocol) adalah standar terbuka yang memungkinkan asisten AI menggunakan tool dan data dari luar.

- Setiap query diurai, diperiksa biayanya, dijalankan dalam mode baca saja, dan dicatat.
- Database itu sendiri menolak operasi penulisan, sehingga kesalahan pada validator tidak dapat menyebabkan hilangnya data.
- **Bukti:** test suite *red team* yang bersifat adversarial serta 338 tes terhadap database Postgres sungguhan. Dalam benchmark, `gpt-5-mini` menjawab 29 dari 30 pertanyaan dengan benar di bawah penilaian yang ketat.

Inilah server database yang menjadi fondasi bagi empat proyek lain: *harness* evaluasi, gateway, proyek tracing, dan environment analis SQL. *Harness* evaluasi mengukur agen yang menggunakannya, dan skema tool-nya diperbaiki setelah *harness* tersebut menemukan bahwa skema itu tidak kompatibel dengan mode ketat (*strict mode*) OpenAI.
