# Android native renderer starter

Folder ini adalah sumber awal untuk native plugin. Ini **belum dihubungkan otomatis** ke APK pada Milestone 0.

## Mengapa dipisah?

Capacitor menghasilkan proyek Android melalui `npx cap add android`. Implementasi Kotlin akan ditempatkan pada proyek Android tersebut, lalu didaftarkan di `MainActivity`. Dengan begitu, web UI tetap portable dan mesin render native tetap berada di Android.

## Implementasi berikutnya

1. Buat plugin Capacitor `NativeRenderPlugin`.
2. Tambahkan capability check untuk encoder H.264/AAC.
3. Implementasikan frame scheduler dengan timestamp berbasis microsecond.
4. Render frame ke input Surface MediaCodec.
5. Encode audio AAC.
6. Mux track audio/video menggunakan MediaMuxer.
7. Tangani EOS, drain encoder, release resource, dan validasi output.

Jangan mengklaim export sukses sebelum muxer selesai menulis file dan file output tervalidasi.
