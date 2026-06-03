import React from "react";
import "../assets/css/CredibilityBanner.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const CredibilityBanner = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  return (
    <div
      className="credibility-banner-container"
      style={{ backgroundColor: "#006a2f", color: "white" }}
    >
      <div className="credibility-banner-content" style={{ color: "white" }}>
        <h2>Discover Your Dream Career Opportunity</h2>
        <p>
          Join millions of professionals and discover top career opportunities
          at the most reputable companies.
        </p>
        <button
          onClick={user ? () => navigate("/") : () => navigate("/register")}
          className="register-button" // This class is from CredibilityBanner.css
          // Inline styles to override and adapt to the new background
          style={{
            backgroundColor: "white",
            color: "#006a2f",
            fontWeight: "bold",
            border: "none",
          }}
        >
          Register Now
        </button>
      </div>
    </div>
  );
};

export default CredibilityBanner;
