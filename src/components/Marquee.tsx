const words = [
  'Стрижка',
  'Борода',
  'Королевское бритьё',
  'Уход',
  'Камуфляж седины',
  'Точная форма',
]

export function Marquee() {
  return (
    <div className="marquee">
      <ul className="marquee__list" aria-label="Направления студии">
        {words.map((word) => (
          <li className="marquee__item" key={word}>
            <span>{word}</span>
            <span className="marquee__star" aria-hidden="true">
              ✦
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
