import { Link } from 'react-router-dom';
import './NotFoundPage.css';

function NotFoundPage() {
  return (
    <div className="container not-found">
      <h1>404</h1>
      <p>The page you are looking for has moved into the void.</p>
      <Link to="/" className="btn btn--primary">
        Back to storefront
      </Link>
    </div>
  );
}

export default NotFoundPage;
