import { splitBasmala } from '../../lib/quranText'
import type { Section } from '../../lib/quranText'

type Props = { sections: Section[] }

export default function QuranSections({ sections }: Props) {
  return (
    <>
      {sections.map((section) => {
        const first = splitBasmala(
          section.ayahs[0].text,
          section.number,
          section.ayahs[0].numberInSurah
        )

        return (
          <section key={section.number} className="mb-6">
            <h2 className="font-heading text-xl font-bold text-forest mb-3">{section.name}</h2>

            {first.basmala && (
              <p className="font-quran text-2xl text-forest mb-3">{first.basmala}</p>
            )}

            <p className="font-quran text-2xl leading-[2.8] bg-warm border border-line rounded-3xl p-5">
              {section.ayahs.map((ayah, index) => (
                <span key={ayah.numberInSurah}>
                  {index === 0 ? first.text : ayah.text}{' '}
                  <span className="text-gold">
                    ﴿{ayah.numberInSurah.toLocaleString('ar-EG')}﴾
                  </span>{' '}
                </span>
              ))}
            </p>
          </section>
        )
      })}
    </>
  )
}