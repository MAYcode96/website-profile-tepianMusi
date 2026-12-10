import { perigi, perigi_detail, siabang, siabang_detail, galeriPerigi, galeriSiabang } from '../assets'

// Galeri: foto dibaca otomatis dari folder (lihat assets/index.js). `info` = judul dan penjelasan
// yang muncul saat kursor diarahkan, urutannya sama dengan urutan foto di folder.
// Foto yang belum punya info otomatis berjudul "Foto 1", "Foto 2", dan seterusnya.
const galeri = (fotos, info = []) =>
  fotos.map((src, i) => ({
    src,
    title: info[i]?.title ?? `Foto ${i + 1}`,
    caption: info[i]?.caption ?? '',
  }))

/**
 * Isi tiap kampung. Halaman detail punya tiga bagian: video dokumenter (`video`, `poster`),
 * tentang kampung (`about`, daftar halaman) dan galeri (`gallery`). Nilai null = tampil placeholder.
 * Di `about`, paragraf pertama tampil besar sebagai pembuka, sisanya sebagai teks padat.
 * Mau dua halaman? Tambahkan satu objek lagi ke `about`.
 */
export const villages = [
  {
    id: 'perigi',
    navLabel: 'Kampung Perigi',
    tag: 'kampung perigi',
    quote: '“Menjaga warisan budaya di tepi sungai”',
    description:
      'Di tepian Sungai Musi, Kampung Perigi menyimpan rumah-rumah lama yang masih berdiri dan dihuni. Bangunan kayunya menjadi saksi kehidupan warga dari masa ke masa, dari cara membangun, berkumpul, hingga menjaga kebersamaan di tepi sungai. Jelajahi kampung ini dan temukan satu bab Palembang yang jarang diceritakan.',
    photo: perigi,
    detail: {
      video: null, // contoh: '/media/perigi.mp4'
      poster: null,
      about: [
        {
          title: 'Tentang Kampung Perigi',
          image: perigi_detail,
          paragraphs: [
            'Kampung Perigi berdiri di tepian Sungai Musi, Palembang, dan dikenal lewat rumah-rumah lamanya yang masih berdiri dan dihuni.',
            'Selain rumah-rumah lamanya, salah satu yang paling dikenal adalah rumah singgah Soekarno. Menurut cerita setempat, Bung Karno pernah singgah di sini pada masa perjuangan menjelang kemerdekaan. Rumahnya masih terjaga, dengan arsitektur yang dipertahankan dan perabot antik di dalamnya.',
            'Bagi warga, rumah-rumah lama bukan sekadar bangunan, tetapi tempat berkumpul, bercerita, dan menjaga kebersamaan antartetangga.',
          ],
        },
      ],
      gallery: galeri(galeriPerigi, [
        { title: 'Photo 1', caption: 'Ikan yang sedang dijemur.' },
        { title: 'Photo 2', caption: 'jenis ikan yang lagi dproduksi.' },
        { title: 'Photo 3', caption: 'Warga sedang membersihkan ikan.' },
        { title: 'Photo 4', caption: '' },
      ]),
    },
  },
  {
    id: 'siabang',
    navLabel: 'Kampung Siabang',
    tag: 'kampung siabang',
    quote: '“Sentra ikan asin di tepi sungai, dari tangan warga ke meja kita”',
    description:
      'Di tepian Sungai Musi, Kampung Siabang dikenal sebagai sentra ikan asin. Dari pagi, warga menyiangi, menggarami, dan menjemur ikan di bawah terik matahari, menjaga cara olah yang diwariskan turun-temurun. Jelajahi keseharian di balik rasa asin yang sampai ke meja makan banyak keluarga.',
    photo: siabang,
    detail: {
      video: null,
      poster: null,
      about: [
        {
          title: 'Tentang Kampung Siabang',
          image: siabang_detail,
          paragraphs: [
            'Kampung Siabang adalah sentra ikan asin di tepi Sungai Musi, tempat usaha rumahan dan kerja bersama warga berjalan setiap hari.',
            'Ikan dibersihkan, digarami, lalu dijemur berjajar di bawah matahari. Cara kerja sederhana ini diwariskan antar keluarga dan menjadi sumber penghidupan banyak warga.',
            'Berkunjung ke sini berarti melihat langsung perjalanan ikan asin, dari tangan para pengolahnya hingga sampai ke dapur kita.',
          ],
        },
      ],
      gallery: galeri(galeriSiabang, [
        { title: 'Photo 1', caption: 'Ikan yang sedang dijemur.' },
        { title: 'Photo 2', caption: 'jenis ikan yang lagi dproduksi.' },
        { title: 'Photo 3', caption: 'Warga sedang membersihkan ikan.' },
        { title: 'Photo 4', caption: '' },
      ]),
    },
  },
]