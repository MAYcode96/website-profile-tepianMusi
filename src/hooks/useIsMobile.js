import { useSyncExternalStore } from 'react'

export const MOBILE_MAX = 899 // lebar (px) terbesar yang dianggap layar HP/tablet kecil
const query = `(max-width: ${MOBILE_MAX}px)`

const subscribe = (cb) => {
  const m = window.matchMedia(query)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

/** true di layar sempit; berubah otomatis saat jendela melewati batas. */
export default function useIsMobile() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}
