# Kampung Perigi

Website parallax satu halaman: **Beranda → Tentang Kampung Perigi → Kampung Siabang**.
Tombol **Jelajahi Lebih** membuka layar detail (About/Story/Location, Galeri, Video) dengan transisi awan.

Stack: Vite + React, GSAP ScrollTrigger (parallax), Lenis (smooth scroll), CSS Modules.

## Menjalankan

```bash
npm install
npm run dev
```

## Mengganti aset placeholder dengan aset Figma

Aset di `src/assets/` saat ini **placeholder** (gambar belum bisa diunduh otomatis dari Figma).
Ekspor dari Figma (klik layer → panel Export → PNG @2x / SVG), lalu timpa:

| File | Layer di Figma | Format |
| --- | --- | --- |
| `cloud.png` | `cloud_PNG112271 1/2/3` (gambar sama dipakai ulang) | PNG |
| `village.png` | `Village photo` (frame "perigi page") | PNG |
| `emblem.svg` | `Heritage tower emblem` | SVG |
| `arrow.svg` | `Vector` di dalam `CTA button` | SVG |

Lalu di `src/assets/index.js` ubah `./cloud.svg` → `./cloud.png` dan `./village.svg` → `./village.png`.

Foto, galeri (4 gambar), dan video tiap kampung diatur di `src/data/villages.js`.

## Struktur

```
src/
  assets/        aset + index.js (satu pintu impor)
  components/    Navbar, Hero, VillageSection, Clouds, DetailOverlay,
                 AboutPanel (tab), Gallery, VideoPanel
  data/          villages.js (isi per kampung)
  hooks/         useParallax, useStageScale
  lib/           lenis.js (smooth scroll + scrollTo)
  styles/        global.css
```

## Catatan

- Desain dibuat di lebar 1440px; panggung diskalakan mengikuti lebar jendela (`useStageScale`, CSS `zoom`).
  Versi HP belum dibuat.
- Parallax: atur `data-speed` pada elemen (positif = lebih lambat/terasa jauh, negatif = lebih cepat).
- `Esc` atau tombol **Kembali** menutup layar detail.
