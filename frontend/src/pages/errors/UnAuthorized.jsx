import { Link } from "react-router-dom";
import "@/assets/css/unAuthorized.css";

const Unauthorized = () => {
  return (
    <div className="container">
      <h1 className="code">403</h1>
      <h2 className="title">Unauthorized Access</h2>
      <p className="text">You don’t have permission to view this page.</p>

      <Link to="/" className="button">
        Go back to Home
      </Link>
    </div>
  );
};

export default Unauthorized;
