import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initLenis } from './lib/lenis'
import useStageScale from './hooks/useStageScale'
import GlobalClouds from './components/GlobalClouds'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VillageSection from './components/VillageSection'
import Footer from './components/Footer'
import DetailOverlay from './components/DetailOverlay'
import { villages } from './data/villages'

export default function App() {
  const [opened, setOpened] = useState(null) // village yang sedang dijelajahi
  useStageScale()

  useEffect(() => {
    initLenis()
    // Hitung ulang posisi setelah font & gambar termuat
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <GlobalClouds />
      <Navbar />
      <main>
        <Hero />
        {villages.map((v, i) => (
          <VillageSection key={v.id} village={v} index={i} flip={i % 2 === 1} onExplore={setOpened} />
        ))}
      </main>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Footer />
      </div>
      {opened && <DetailOverlay village={opened} onClose={() => setOpened(null)} />}
    </>
  )
}
