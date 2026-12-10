import { cloud } from '../assets'

// Awan lokal untuk layar detail (panel Video). Awan halaman utama ada di GlobalClouds.jsx.
// Semua awan di sini bergerak sama saat di-scroll; ubah angka untuk lebih pelan/cepat (0 = diam).
export const CLOUD_SPEED = 0.4

/**
 * Sekumpulan awan absolut. Tiap item: { left, top, w, h, opacity, rotate }
 */
export default function Clouds({ items, className }) {
  return (
    <div className={className} aria-hidden="true">
      {items.map((c, i) => (
        <img
          key={i}
          src={cloud}
          alt=""
          data-speed={CLOUD_SPEED}
          style={{
            position: 'absolute',
            left: c.left,
            top: c.top,
            width: c.w,
            height: c.h,
            opacity: c.opacity,
            objectFit: 'cover',
            pointerEvents: 'none',
            transform: `rotate(${c.rotate || 0}deg)`,
          }}
        />
      ))}
    </div>
  )
}
