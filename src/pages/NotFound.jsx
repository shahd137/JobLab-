import { Link } from "react-router-dom";
function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>
          Sorry, the page you're looking for doesn't exist.
        </p>
        <Link to="/" className="primary-button">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
export default NotFound;