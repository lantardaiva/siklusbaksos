# Siklus Bakti Sosial

Siklus jaga pemeriksaan kesehatan dan sirkumsisi, 7 dan 8 Januari 2027, pukul 08.00 sampai 17.00. Visus dan Poli Obgyn sampai 12.00. Satu halaman HTML dan satu fungsi Vercel (`api/siklus.js`) untuk menyimpan siklus bersama.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Flantardaiva%2Fsiklusbaksos&project-name=siklusbaksos&repository-name=siklusbaksos)

## Deploy ke Vercel

1. Masuk ke [vercel.com/new](https://vercel.com/new) dengan akun GitHub pemilik repo ini.
2. Pilih `siklusbaksos`, lalu tekan **Import**.
3. Tekan **Deploy**. Semua pengaturan sudah ada di `vercel.json`, jadi tidak ada yang perlu diisi.

Cara ini membuat situs diperbarui setiap kali repo berubah. Tombol Deploy di atas membuat salinan repo baru, jadi pakai itu hanya untuk akun lain.

## Mengaktifkan penyimpanan bersama

Sekali saja, supaya hasil edit admin terlihat oleh semua pengunjung:

1. Di proyek Vercel, buka tab **Storage**, tekan **Create Storage**, lalu pilih **Blob**.
2. Tekan **Continue**, lalu atur akses ke **Private**. Pilih wilayah Singapore.
3. Hubungkan ke proyek `siklusbaksos`.
4. Buka **Deployments**, lalu **Redeploy** versi terakhir.

Selama belum aktif, perubahan hanya tersimpan di browser admin.

## Mengatur tahun, titik, dan jam

Buka **Master Peserta Bakti Sosial**, masukkan kode admin, lalu pilih lembar **Acara**. Di sana ada judul, nama acara, tahun, titik (nama, tanggal, tim), dan jam sesi. Atur titik lebih dulu sebelum mengisi Excel, karena pilihan Tim di Excel mengikuti nama titik. Bila titik berubah, unduh Excel lagi dari halaman.

## Mengisi peserta dan role

Halaman ini sengaja kosong. Peserta dimasukkan lewat Excel:

1. Ambil `format-spreadsheet/Format-Peserta-Kosong.xlsx`, atau unduh dari **Master Peserta Bakti Sosial**.
2. Isi lembar **Peserta**. Kolom B sampai D wajib: Nama, Peran (Operator atau Tim Medis), dan Tim. Kolom E sampai T (posisi per sesi) opsional. Bila kosong, halaman membagi posisinya.
3. Ubah jumlah orang di lembar **Role** bila perlu.
4. Buka **Master Peserta Bakti Sosial**, masukkan kode admin, lalu tekan **Impor Excel**.

Tanpa kode admin, halaman hanya bisa dilihat, dicari, dicetak, dan disimpan. Kodenya tidak ditulis di repo ini.

Setelah penyimpanan aktif, setiap perubahan admin tersimpan otomatis dan terlihat oleh semua pengunjung dalam satu sampai dua menit, termasuk nama peserta. Data itu ada di Vercel Blob, bukan di repo ini. Repo ini publik, jadi jangan mengunggah berkas yang berisi nama peserta.

## Isi

| Berkas | Isi |
| --- | --- |
| `public/index.html` | Halaman siklus |
| `api/siklus.js` | Membaca dan menyimpan siklus. Menyimpan perlu kode admin |
| `format-spreadsheet/` | Format Excel kosong, dengan petunjuk di lembar pertama |
| `vercel.json` | Pengaturan Vercel, termasuk larangan indeks mesin pencari |
