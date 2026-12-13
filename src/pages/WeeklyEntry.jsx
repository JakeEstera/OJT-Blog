import { Link, useParams } from 'react-router-dom'
import weeks from '../data/weeks.js'
import Reveal from '../components/Reveal.jsx'
import CircularCarousel from '../components/CircularCarousel.jsx'
import NotFound from './NotFound.jsx'

export default function WeeklyEntry() {
  const { week } = useParams()
  const index = weeks.findIndex((w) => String(w.week) === week)
  if (index === -1) return <NotFound />

  const entry = weeks[index]

  return (
    <article>
      <Link to="/weekly" className="back">← All weekly reports</Link>
      <span className="eyebrow">{entry.dateRange}</span>
      <h1 className="page-title">Week {entry.week}</h1>

      {entry.images?.length > 0 && (
        <Reveal>
          <h2>Photos</h2>
          <div className="week-carousel-clip">
          <div className="week-carousel week-carousel--circular">
            <CircularCarousel
              items={entry.images}
              preset="cylinder"
              intro="rise"
              cardWidth={320}
              aspectRatio={0.8}
              gap={20}
              speed={10}
              fadeColor="#092328"
              cornerRadius={16}
            />
          </div>
          </div>
        </Reveal>
      )}


      <Reveal className="learned">
        <h2>What I learned</h2>
        <blockquote className="quote">
          {entry.learnings.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
        </blockquote>
      </Reveal>
    </article>
  )
}
