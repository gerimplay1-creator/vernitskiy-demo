interface LogoProps {
  compact?: boolean
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <a className={`logo${compact ? ' logo--compact' : ''}`} href="#home" aria-label="VERNITSKIY BARBER STUDIO — на главную">
      <span className="logo__mark" aria-hidden="true">
        V
      </span>
      <span className="logo__text">
        <span className="logo__name">VERNITSKIY</span>
        <span className="logo__sub">Barber Studio</span>
      </span>
    </a>
  )
}
