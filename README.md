# Music Visualizer Studio

Fondasi awal proyek **HTML → APK** dengan arsitektur hybrid:
- Web UI: Vite + HTML/CSS/JavaScript
- Android host: Capacitor
- Target render native (tahap berikutnya): Kotlin + MediaCodec + MediaMuxer + OpenGL ES
- Target output: MP4 1080p, H.264 + AAC

> Status: **Milestone 0 — project scaffold**. Ini belum merupakan aplikasi render MP4 yang selesai. Render native sengaja belum diaktifkan sebelum diuji pada perangkat Android.

## Struktur

```text
src/                    Web app
android-native/         Contoh sumber plugin Kotlin untuk integrasi Android
.github/workflows/      Build web + Android APK
capacitor.config.json   Konfigurasi Capacitor
```

## Menjalankan versi web

Persyaratan: Node.js 20+

```bash
npm install
npm run dev
```

## Membuat proyek Android lokal

Persyaratan: Android Studio/Android SDK, JDK 21, Node.js 20+

```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

Untuk sementara aplikasi Android hanya menampilkan Web UI. Folder `android-native/` berisi **starter source** plugin native yang akan diintegrasikan setelah proyek Android dibuat. Ikuti `android-native/README.md`.

## Build APK melalui GitHub Actions

1. Upload seluruh isi ZIP ini ke repository GitHub.
2. Buka tab **Actions**.
3. Jalankan workflow **Build Android APK** dengan tombol **Run workflow**.
4. Setelah selesai, unduh artifact `music-visualizer-debug-apk`.

Workflow membuat proyek Android Capacitor, lalu membangun APK debug. APK ini masih berisi UI dasar, belum mempunyai encoder MP4 native.

## Prinsip render yang akan diterapkan

- Durasi berasal dari timeline proyek, bukan batas jumlah frame tetap.
- Frame memiliki presentation timestamp berdasarkan FPS.
- Encoder dan muxer harus di-drain sampai EOS sebelum file dianggap selesai.
- Audio dan video memakai timebase/timestamp yang konsisten.
- Render panjang perlu diuji bertahap (5, 10, 30, 60, 180 detik).
- File final harus divalidasi sebelum ditampilkan sebagai hasil sukses.

## Roadmap

- [x] Milestone 0: web + Capacitor scaffold
- [ ] Milestone 1: native render diagnostic dan capability check
- [ ] Milestone 2: frame scheduler + OpenGL renderer
- [ ] Milestone 3: MediaCodec H.264 encoder
- [ ] Milestone 4: MediaMuxer + audio AAC
- [ ] Milestone 5: durasi panjang, portrait/landscape, validasi MP4
- [ ] Milestone 6: music player, FFT visualizer, timeline dan editor

## Catatan penting

GitHub Actions membangun APK menggunakan Android SDK. Jika layanan HTML-to-APK yang biasa digunakan tidak mengizinkan penambahan kode Kotlin/native plugin, layanan tersebut tidak dapat menjalankan native rendering. Gunakan APK hasil build Capacitor untuk jalur native.
