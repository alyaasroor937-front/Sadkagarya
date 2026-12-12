import Hero from '../components/home/Hero'
import Shortcuts from '../components/home/Shortcuts'
import NashwaDua from '../components/home/NashwaDua'
import DateCard from '../components/home/DateCard'
import PrayerCard from '../components/home/PrayerCard'

export default function Home() {
  return (
    <main className="px-4">
      <Hero />
      <div className="max-w-2xl mx-auto m-4 space-y-4">
  <DateCard />
  <PrayerCard />
</div>
      <Shortcuts />
      <NashwaDua />
    </main>
  )
}