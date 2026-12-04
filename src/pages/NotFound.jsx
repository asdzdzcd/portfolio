import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="min-h-[100svh] grid place-items-center px-6 dot-grid">
      <div className="text-center">
        <p className="font-mono text-sm text-cyan-ink">HTTP 404 · route not found</p>
        <h1 className="mt-3 font-display text-6xl font-bold tracking-tight">Nothing deployed here.</h1>
        <Link to="/" className="btn btn-primary mt-8">
          Back to portfolio
        </Link>
      </div>
    </main>
  )
}
