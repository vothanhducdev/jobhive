import { useState } from "react";
import { useAuth } from "./AuthContext";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faKey, faEnvelope, faUser } from "@fortawesome/free-solid-svg-icons";

import Form from "react-bootstrap/Form";

const RegisterForm = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { register } = useAuth();

  // Handle input change
  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    register(user);
  };

  return (
    <>
      <div className=" d-flex justify-content-center align-items-center vh-100">
        <form
          onSubmit={handleSubmit}
          className="p-4 border rounded"
          style={{ minWidth: "600px", fontSize: "14px" }}
        >
          <h4 style={{ color: "rgb(0,177,79)" }}>Welcome to Jobhive</h4>
          <p>
            Let's build a stand-out profile and get ideal career opportunities.
          </p>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <div className="d-flex align-items-center ">
              <FontAwesomeIcon
                icon={faUser}
                style={{ color: "rgb(0,177,79)" }}
                className="me-2"
              />
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Name"
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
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
          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">
              {" "}
              Confirm Password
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
                id="confirmPassword"
                name="confirmPassword"
                placeholder="ConfirmPassword"
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div>
            <Form.Check type="radio" id="custom-api-radio" className="mb-3">
              <Form.Check.Input type="radio" isValid />
              <Form.Check.Label>
                <p>
                  I have read and agree to the{" "}
                  <span style={{ color: "rgb(0, 177,79)" }}>
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span style={{ color: "rgb(0, 177,79)" }}>
                    Privacy Policy
                  </span>{" "}
                  of Jobhive.
                </p>
              </Form.Check.Label>
            </Form.Check>
          </div>
          <button type="submit" className="btn btn-success w-100">
            Register
          </button>
          <p className="text-center mt-3">
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: "rgb(0, 177, 79)", textDecoration: "none" }}
            >
              Login here
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default RegisterForm;
