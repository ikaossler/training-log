import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <>
      <h1 className="hero">Lost your way?</h1>
      <p className="intro">This page doesn’t exist. Maybe it was moved, or the address has a typo.</p>
      <Link to="/" className="back-link">← Back to all training</Link>
    </>
  )
}

export default NotFoundPage