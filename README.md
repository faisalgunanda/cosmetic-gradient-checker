# 💄 Cosmetic Gradient Checker

Cosmetic Gradient Checker adalah aplikasi web sederhana untuk membantu mengecek dan memvisualisasikan gradasi warna kosmetik berdasarkan input pengguna (kamera, upload gambar, atau teks).

Project ini dibuat menggunakan **Vue.js 3**, **Pinia**, **Tailwind CSS**, dan **TypeScript**, serta memanfaatkan **Tesseract.js** untuk fitur OCR (Optical Character Recognition).

---

## ✨ Fitur

* 📷 Mode Kamera (capture langsung dari device)
* 📁 Upload Gambar
* ✍️ Input Teks Manual
* 🔍 OCR otomatis dari gambar menggunakan Tesseract.js
* 🔄 Pergantian mode otomatis mereset ingredients
* 🎨 Tampilan clean dengan Tailwind CSS
* ⚡ State management menggunakan Pinia

---

## 🛠️ Tech Stack

* **Vue.js 3** (Composition API)
* **TypeScript**
* **Pinia** (State Management)
* **Tailwind CSS**
* **Vite**
* **Tesseract.js** (OCR untuk ekstraksi teks dari gambar)

---

## 📦 Instalasi

Pastikan Node.js sudah terinstall.

```bash
# install dependencies
npm install

# jalankan development server
npm run dev
```

---

## 🧠 Cara Kerja OCR

Aplikasi menggunakan **Tesseract.js** untuk membaca teks dari gambar yang diupload atau dari kamera. Hasil OCR kemudian diproses untuk mengekstrak informasi ingredients kosmetik dan divisualisasikan dalam bentuk gradasi warna.

---

## 🚀 Catatan

* Akurasi OCR bergantung pada kualitas gambar
* Disarankan menggunakan gambar dengan pencahayaan baik dan teks yang jelas
* Proses OCR dilakukan di client-side (browser)

---
