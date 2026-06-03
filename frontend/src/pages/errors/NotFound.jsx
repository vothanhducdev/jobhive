import { Link } from "react-router-dom";
import "@/assets/css/notFound.css";

const NotFound = () => {
  return (
    <div className="container">
      <h1 className="code">404</h1>
      <h2 className="title">Page Not Found</h2>
      <p className="text">
        The page you're looking for doesn’t exist or has been moved.
      </p>

      <Link to="/" className="button">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
