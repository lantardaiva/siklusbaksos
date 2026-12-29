# Siklus Bakti Sosial

Siklus jaga pemeriksaan kesehatan dan sirkumsisi, 7 dan 8 Januari 2027. Satu halaman HTML, tanpa server dan tanpa proses build.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Flantardaiva%2Fsiklusbaksos&project-name=siklusbaksos&repository-name=siklusbaksos)

## Deploy ke Vercel

1. Masuk ke [vercel.com/new](https://vercel.com/new) dengan akun GitHub pemilik repo ini.
2. Pilih `siklusbaksos`, lalu tekan **Import**.
3. Tekan **Deploy**. Semua pengaturan sudah ada di `vercel.json`, jadi tidak ada yang perlu diisi.

Cara ini membuat situs diperbarui setiap kali repo berubah. Tombol Deploy di atas membuat salinan repo baru, jadi pakai itu hanya untuk akun lain.

## Mengisi peserta dan role

Halaman ini sengaja kosong. Peserta dimasukkan lewat Excel:

1. Ambil `format-spreadsheet/Format-Peserta-Kosong.xlsx`, atau unduh dari **Master Peserta Bakti Sosial**.
2. Isi lembar **Peserta**. Kolom B sampai D wajib: Nama, Peran (Operator atau Tim Medis), dan Tim. Kolom E sampai L (posisi per sesi) opsional. Bila kosong, halaman membagi posisinya.
3. Ubah jumlah orang di lembar **Role** bila perlu.
4. Buka **Master Peserta Bakti Sosial**, masukkan kode admin, lalu tekan **Impor Excel**.

Tanpa kode admin, halaman hanya bisa dilihat, dicari, dicetak, dan disimpan. Kodenya tidak ditulis di repo ini.

Data hanya tersimpan di browser yang dipakai, jadi tidak ikut terunggah ke repo ini. Untuk membagikan siklus yang sudah terisi, tekan **Simpan berkas** atau **Cetak**, lalu kirim berkasnya. Repo ini publik, jadi jangan mengunggah berkas yang berisi nama peserta.

## Isi

| Berkas | Isi |
| --- | --- |
| `public/index.html` | Halaman siklus |
| `format-spreadsheet/` | Format Excel kosong, dengan petunjuk di lembar pertama |
| `vercel.json` | Pengaturan Vercel, termasuk larangan indeks mesin pencari |
