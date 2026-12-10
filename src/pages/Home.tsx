import Hero from '../components/home/Hero'
import Shortcuts from '../components/home/Shortcuts'
import NashwaDua from '../components/home/NashwaDua'

export default function Home() {
  return (
    <main className="px-4">
      <Hero />
      <Shortcuts />
      <NashwaDua />
    </main>
  )
}