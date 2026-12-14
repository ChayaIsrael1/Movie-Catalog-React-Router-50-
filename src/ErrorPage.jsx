import { Link } from 'react-router-dom'

function ErrorPage() {
    return (
        <>
        <p>Something went wrong. 404</p>
        <Link to = "/">Go Home</Link>
        </>
    )
}
export default ErrorPage