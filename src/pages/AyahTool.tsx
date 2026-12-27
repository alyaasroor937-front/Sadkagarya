import { useEffect, useState } from 'react'

type Item = { id: string; ref: string; topic: string }
type Loaded = { id: string; topic: string; text: string; source: string }

// المرجع (سورة:آية) هو اللي بنحدده، والنص بييجي من الـ API
// الأدعية القديمة محتفظة بنفس الـ id عشان المفضلة متضيعش
const items: Item[] = [
 
  { id: 'quran-qasas-24', ref: '28:24', topic: 'provision' },
  { id: 'quran-kahf-10', ref: '18:10', topic: 'success' },
  { id: 'quran-nuh-28', ref: '71:28', topic: 'parents' },
]

function cleanName(name: string): string {
  return name
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/\u0671/g, '\u0627')
    .replace(/^سورة\s*/, '')
    .trim()
}

async function loadItem(item: Item): Promise<Loaded> {
  const res = await fetch(`https://api.alquran.cloud/v1/ayah/${item.ref}/quran-uthmani`)
  if (!res.ok) throw new Error(item.ref)
  const data = (await res.json()).data

  return {
    id: item.id,
    topic: item.topic,
    text: data.text,
    source: `${cleanName(data.surah.name)}: ${data.numberInSurah}`,
  }
}

function toSnippet(d: Loaded): string {
  return `  {
    id: '${d.id}',
    text: ${JSON.stringify(d.text)},
    source: '${d.source}',
    kind: 'quran',
    topic: '${d.topic}',
  },`
}

export default function AyahTool() {
  const [list, setList] = useState<Loaded[] | null>(null)
  const [error, setError] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    Promise.all(items.map(loadItem))
      .then(setList)
      .catch(() => setError(true))
  }, [])

  function copyAll() {
    if (!list) return
    navigator.clipboard.writeText(list.map(toSnippet).join('\n')).then(() => setCopied(true))
  }

  if (error) return <p className="text-center p-6">حصلت مشكلة في الجلب، جرّبي Refresh</p>
  if (!list) return <p className="text-center p-6">جاري التحميل...</p>

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-2xl font-bold text-forest mb-2">أداة مؤقتة: نصوص الأدعية</h1>
      <p className="text-muted mb-4">راجعي كل آية على المصحف قبل النسخ</p>

      <button onClick={copyAll} className="px-6 py-2 rounded-full bg-forest text-warm mb-4">
        {copied ? 'اتنسخت ✓' : 'نسخ كل الأدعية'}
      </button>

      {list.map((d) => (
        <div key={d.id} className="bg-warm border border-line rounded-3xl p-5 mb-3">
          <p className="font-quran text-2xl leading-loose">{d.text}</p>
          <p className="text-sm text-muted mt-2">{d.source}</p>
          <p className="text-xs text-muted">الموضوع: {d.topic}</p>
        </div>
      ))}
    </main>
  )
}