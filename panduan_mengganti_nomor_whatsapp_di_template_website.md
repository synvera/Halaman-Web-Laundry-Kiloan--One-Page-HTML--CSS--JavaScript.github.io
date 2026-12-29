# Panduan Mengganti Nomor WhatsApp

Panduan ini membantu Anda mengganti nomor WhatsApp tujuan pada template website (file `index.html`) agar setiap tombol pesan dan formulir pemesanan langsung mengarah ke nomor bisnis Anda.

---

## 1. Persiapan
* Buka folder template website Anda.
* Klik kanan file **`index.html`**, lalu buka menggunakan **text editor** seperti **VS Code**, **Sublime Text**, atau **Notepad**.

---

## 2. Format Nomor WhatsApp yang Benar
Gunakan format internasional **tanpa tanda `+`, spasi, atau tanda hubung (`-`)**. Ganti angka `0` di depan dengan kode negara Indonesia (`62`).

| Contoh Nomor Asli | Format yang Benar |
| :--- | :--- |
| `0812-3456-7890` | `6281234567890` |
| `+62 812 3456 7890` | `6281234567890` |
| `081200000000` | `6281200000000` |

---

## 3. Cara Mengganti Nomor di Kode Sumber

1. Di dalam file `index.html`, tekan **`Ctrl + F`** (Windows/Linux) atau **`Cmd + F`** (Mac) untuk membuka kolom pencarian.
2. Cari salah satu kata kunci berikut:
   * `WA_NUMBER`
   * `wa.me`
3. Anda akan menemukan bagian kode JavaScript di bagian bawah file seperti ini:

```javascript
const WA_NUMBER = '6281200000000';
```

4. Ganti angka di dalam tanda kutip dengan nomor WhatsApp bisnis Anda. Contoh:

```javascript
const WA_NUMBER = '6281234567890';
```

5. Periksa juga atribut `href` pada tombol WhatsApp (jika ada nilai *default*):

```html
<a href="https://wa.me/6281200000000" ...>
```

   Ganti angkanya menjadi nomor yang sama (`6281234567890`).

6. **Simpan perubahan** dengan menekan **`Ctrl + S`** (Windows/Linux) atau **`Cmd + S`** (Mac).

---

## 4. Cara Menguji Hasilnya
1. Buka file `index.html` di browser (Chrome, Edge, atau Firefox).
2. Isi formulir pemesanan atau klik tombol **Kirim via WhatsApp** / **Lanjut ke WhatsApp**.
3. Pastikan browser mengarahkan Anda ke halaman `wa.me` dengan **nomor tujuan yang benar** dan isi pesan otomatis sudah sesuai.

---

## 5. Kendala Umum
* **Nomor tidak ditemukan di WhatsApp:** Pastikan angka `0` di depan sudah diganti menjadi `62` dan tidak ada spasi atau tanda `-`.
* **Perubahan belum terlihat:** Simpan ulang file di text editor (`Ctrl + S`), lalu muat ulang (*refresh*) halaman di browser (`Ctrl + R` atau `F5`).