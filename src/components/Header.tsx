export function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="#home">PJS</a>
      <nav aria-label="주요 탐색">
        {['Projects', 'Tech', 'Experience', 'Contact'].map(item =>
          <a key={item} href={'#' + item.toLowerCase()}>{item}</a>
        )}
      </nav>
    </header>
  )
}
