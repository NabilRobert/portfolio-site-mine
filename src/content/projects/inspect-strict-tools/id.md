---
title: "Inspect AI: skema tool mode strict, dilaporkan ke upstream"
pitch: "Bug yang saya temukan di tool open source yang banyak dipakai untuk menguji AI, lalu saya laporkan kepada pembuatnya."
summary: Bug yang ditemukan oleh harness evaluasi dalam portofolio ini, diperbaiki di servernya sendiri, lalu dilaporkan ke framework open source Inspect AI.
category: opensource
order: 7
status: review
stack: Python · Inspect AI · OpenAI API · MCP
coverAlt: "Sampul bertuliskan “Strict” di atas kartu berisi baris-baris skema tool, salah satunya disorot, dengan cap merah “400”, dan anak panah yang naik ke tanda isu terbuka; keterangannya “PR #6184 · In review” (pull request #6184, sedang ditinjau), dengan kata “Upstream” di bagian bawah."
links:
  - { label: "Isu #6093", href: "https://github.com/UKGovernmentBEIS/inspect_ai/issues/6093", primary: true }
  - { label: "PR #6184", href: "https://github.com/UKGovernmentBEIS/inspect_ai/pull/6184" }
  - { label: Perbaikan di MCP-backbone, href: "https://github.com/NabilRobert/MCP-backbone/pull/3" }
---

Kontribusi open source yang berawal dari pekerjaan dalam portofolio ini sendiri. Ketika harness evaluasi menjalankan agen terhadap MCP-backbone melalui Inspect AI, framework yang banyak dipakai untuk mengevaluasi model AI, setiap request gagal dengan error bahkan sebelum modelnya berjalan.

- **Penyebabnya:** provider Inspect yang kompatibel dengan OpenAI menandai setiap tool sebagai *strict* secara bawaan, padahal mode strict OpenAI hanya menerima skema tool yang semua argumennya wajib. Tool dengan argumen opsional atau bernilai bawaan, yang sangat umum, membuat seluruh request gagal.
- **Diperbaiki di sisi sendiri:** MCP-backbone kini memublikasikan skema yang sesuai dengan mode strict, disertai tes yang gagal jika ada skema yang tidak sesuai. Harness sengaja tetap mematikan mode strict: semua eksekusi yang dipublikasikan dijalankan tanpanya, dan mengaktifkannya akan mengubah agen yang sedang diukur.
- **Dilaporkan ke upstream:** MCP Python SDK sebelumnya telah menolak arah perubahan ini, sehingga laporan diajukan ke Inspect AI. Laporan itu menunjukkan baris-baris yang tepat, disertai cara mereproduksinya tanpa API key, dan mengusulkan perbaikan: memeriksa skema setiap tool sebelum menandainya sebagai strict. Jalur Responses API milik Inspect sendiri sudah menghindari masalah ini.
- **Status:** pengelola telah menerima isu tersebut, dan perbaikannya kini diajukan sebagai pull request yang sedang ditinjau. Dengan perbaikan ini, Inspect memeriksa skema setiap tool dan hanya mengirim `strict: false` untuk tool yang akan ditolak oleh mode strict, disertai peringatan yang menyebut nama tool tersebut.

Ditemukan oleh harness evaluasi saya, diperbaiki di server saya, dan dilaporkan ke upstream.
