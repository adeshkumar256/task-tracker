import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <main className="not-found">
            <span>404</span>
            <h1>Page not found</h1>
            <Link className="primary-button" to="/home">Back to home</Link>
        </main>
    )
}
