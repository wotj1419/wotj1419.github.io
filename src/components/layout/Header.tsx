export function Header() {
  return (
    <header className="mast">
      <a className="wordmark" href="#home">
        JAESEO PARK
      </a>
      <nav aria-label="주요 탐색">
        {['Projects', 'Tech', 'Experience', 'Contact'].map((item) => (
          <a key={item} href={'#' + item.toLowerCase()}>
            {item}
          </a>
        ))}
      </nav>
      <div className="reading" aria-hidden="true" />
    </header>
  )
}
