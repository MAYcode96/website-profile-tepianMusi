// Satu pintu untuk semua aset.
import cloud from './cloud_PNG112271.png'
import rumah from './rumah.png'
import perigi from './perigi.png' // foto kampung Perigi
import perigi_detail from './perigi_detail.jpg' // foto bagian Tentang Perigi
import ampera from './ampera.png' // jembatan Ampera, hanya untuk hero
import emblem from './emblem.svg'
import siabang from './siabang.png' // foto kampung Siabang
import siabang_detail from './siabang_detail.jpeg' // foto bagian Tentang Siabang

// Foto galeri dibaca otomatis dari folder, diurutkan menurut nomor di nama file.
const dariFolder = (modul) =>
  Object.entries(modul)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url)

const galeriPerigi = dariFolder(
  import.meta.glob('./galery/perigi/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }),
)
const galeriSiabang = dariFolder(
  import.meta.glob('./galery/siabang/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }),
)

export {
  cloud,
  rumah,
  perigi,
  perigi_detail,
  ampera,
  emblem,
  siabang,
  siabang_detail,
  galeriPerigi,
  galeriSiabang,
}