import { Link, Outlet } from 'react-router'

function Layout() {
  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">TRAINING LOG</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/new" className="new-link">+ New</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout