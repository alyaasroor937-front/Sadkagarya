import { useEffect, useState } from 'react'

export default function AudioPlayer({ id }: { id: string }) {
  const [urls, setUrls] = useState<string[]>([])
  const [index, setIndex] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    fetch(`https://api.alquran.cloud/v1/surah/${id}/ar.alafasy`)
      .then((res) => res.json())
      .then((json) => setUrls(json.data.ayahs.map((a: { audio: string }) => a.audio)))
      .catch(() => setUrls([]))
  }, [id])

  if (urls.length === 0) return null

  return (
    <div className="sticky bottom-20 sm:bottom-0 bg-warm border-t border-line p-3 mt-4">
      <p className="text-sm text-muted mb-2">الآية {index + 1} من {urls.length}</p>
      <audio
        className="w-full"
        controls
        src={urls[index]}
        autoPlay={started}
        onPlay={() => setStarted(true)}
        onEnded={() => index < urls.length - 1 && setIndex(index + 1)}
      />
    </div>
  )
}