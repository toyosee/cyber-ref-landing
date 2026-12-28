import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="band prose">
      <h1>This page doesn’t exist</h1>
      <p>The address may have changed. Start from the <Link to="/docs">documentation</Link> or the <Link to="/">home page</Link>.</p>
    </div>
  )
}
