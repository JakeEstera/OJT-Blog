const url = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`

// One themed row: a text block on the left and a scrolling strip of photo tiles on the right.
export default function WorkRow({ index, group }) {
  return (
    <section className="work-row">
      <div className="work-row__intro">
        <span className="work-row__tag">
          <b>{String(index + 1).padStart(2, '0')}</b> {group.tag}
        </span>
        <h3>{group.title}</h3>
        <p>{group.blurb}</p>
      </div>
      <div className="work-row__strip">
        {group.tiles.map((t) => (
          <figure className="work-tile" key={t.label} tabIndex={0}>
            <img src={url(t.photo)} alt={t.label} loading="lazy" draggable={false} />
            <figcaption>
              <span className="work-tile__week">Week {t.week}</span>
              <strong>{t.label}</strong>
              <small>{t.note}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
