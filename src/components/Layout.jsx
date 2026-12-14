import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="brand">App Capacitación</Link>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
