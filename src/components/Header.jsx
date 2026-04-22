import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="logo-link" aria-label="태성화학 홈">
          <span className="logo-text">태성화학</span>
        </Link>
      </div>
    </header>
  )
}

export default Header
