import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faKey, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "./AuthContext";

const LoginForm = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const { login } = useAuth();
  // Handle input change
  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(user);
  };
  return (
    <>
      <div className=" d-flex justify-content-center align-items-center vh-100">
        <form
          onSubmit={handleSubmit}
          className="p-4 border rounded"
          style={{ minWidth: "600px", fontSize: "14px" }}
        >
          <h4 style={{ color: "rgb(0,177,79)" }}>Welcome you back!</h4>
          <p>
            Let's build a stand-out profile and get ideal career opportunities.
          </p>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Email
            </label>
            <div className="d-flex align-items-center ">
              <FontAwesomeIcon
                icon={faEnvelope}
                style={{ color: "rgb(0,177,79)" }}
                className="me-2"
              />
              <input
                type="text"
                className="form-control"
                id="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              {" "}
              Password
            </label>
            <div className="d-flex align-items-center ">
              <FontAwesomeIcon
                icon={faKey}
                style={{ color: "rgb(0,177,79)" }}
                className="me-2"
              />
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-success w-100">
            Login
          </button>
          <p className="text-center mt-3">
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{ color: "rgb(0, 177, 79)", textDecoration: "none" }}
            >
              Register here
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default LoginForm;
