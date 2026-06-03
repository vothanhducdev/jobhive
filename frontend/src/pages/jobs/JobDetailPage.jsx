import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "@/components/AuthContext";
import {
  faBuilding,
  faMapMarkerAlt,
  faDollarSign,
  faBriefcase,
  faStar,
  faShareAlt,
  faHeart,
  faCalendarAlt,
  faUserTie,
  faUsers,
  faClock,
  faTag,
  faCode,
} from "@fortawesome/free-solid-svg-icons";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import axiosClient from "../../utils/axiosClient";
import LoadingSpinner from "../../components/LoadingSpinner";
import "../../assets/css/JobDetailPage.css";

const iconColor = { color: "rgb(0,179,79)" };
// Helper to safely render HTML
const createMarkup = (htmlContent) => {
  return { __html: htmlContent };
};

const defaultContent = {
  description: `
        <h4>No Description Provided</h4>
        <p>Details for this position have not been provided by the employer. Please refer to the company's official website or contact them directly for more information about the role.</p>
    `,
  skills: `
        <h4>No Skills Information Provided</h4>
        <p>The required skills for this role have not been specified. General requirements often include relevant industry experience and technical proficiencies.</p>
    `,
  perks: `
        <h4>No Benefits Information Provided</h4>
        <p>Information about benefits and perks has not been detailed. Standard packages usually include health insurance and paid time off.</p>
    `,
};

// --- MAIN COMPONENT ---
const JobDetailPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [isApplied, setIsApplied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobDetails = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get(`/occupations/${id}`);
        setJob(response.data);
        setError(null);
      } catch (err) {
        setError("Failed to fetch job details. The job may not exist.");
        console.error("Error fetching job details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  useEffect(() => {
    if (!job?.id || !user?.id) return;

    const checkApplied = async () => {
      try {
        const response = await axiosClient.get(`/applications/user/${user.id}`);
        const applications = response.data?.data || response.data || [];

        const applied = applications.some((app) => app.occupation_id == job.id);

        setIsApplied(applied);
      } catch (err) {
        console.error("Failed to fetch applied jobs", err);
        setError("Failed to fetch applied jobs. Please try again later.");
      }
    };

    checkApplied();
  }, [job, user]);

  if (loading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5 text-center">
        <h2>Job Not Found</h2>
        <p>{error}</p>
        <Link to="/jobs" className="btn btn-primary">
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (!job) {
    return null; // Or some other placeholder
  }

  return (
    <div className="job-detail-page bg-light py-5">
      <Container>
        <Row className="g-4">
          {/* Main Content */}
          <Col lg={8}>
            {/* Job Header */}
            <Card className="p-4 mb-4">
              <div className="d-flex flex-column flex-md-row align-items-start">
                <div className="company-logo-detail d-flex align-items-center justify-content-center rounded me-3 bg-light">
                  <FontAwesomeIcon
                    icon={faBuilding}
                    className="fa-2x"
                    style={iconColor}
                  />
                </div>
                <div className="flex-grow-1">
                  <h1 className="job-title h3">{job.title}</h1>
                  <div className="d-flex flex-wrap align-items-center text-muted mb-3">
                    <FontAwesomeIcon
                      icon={faBuilding}
                      className="me-2"
                      style={iconColor}
                    />
                    <Link
                      to={`/company/${job.company?.id}`}
                      className="text-decoration-none text-secondary fw-bold me-3"
                    >
                      {job.company?.name || "Unknown Company"}
                    </Link>
                    <FontAwesomeIcon icon={faClock} className="me-2" />
                    <span>
                      Deadline: {new Date(job.deadline).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-3 mt-md-0">
                    <Button
                      onClick={() => navigate(`/jobs/${id}/apply`)}
                      variant="success"
                      size="lg"
                      className="flex-grow-1 job-action-btn"
                      disabled={isApplied}
                    >
                      {" "}
                      {isApplied ? "Applied" : "Apply Now"}
                    </Button>
                    <Button
                      variant="outline-secondary"
                      className="job-action-btn"
                    >
                      <FontAwesomeIcon icon={faHeart} className="me-2" /> Save
                      Job
                    </Button>
                    <Button
                      variant="outline-secondary"
                      className="job-action-btn"
                    >
                      <FontAwesomeIcon icon={faShareAlt} />{" "}
                      <span className="d-none d-md-inline">Share</span>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Job Details Grid */}
            <Card className="p-4 mb-4">
              <div className="row g-4">
                <div className="col-md-6 col-lg-4" key="salary">
                  <div className="detail-item">
                    <FontAwesomeIcon
                      icon={faDollarSign}
                      className="detail-icon"
                      style={iconColor}
                    />
                    <div>
                      <strong>Salary</strong>
                      <p>{job.salary || "Negotiable"}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-lg-4" key="location">
                  <div className="detail-item">
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="detail-icon"
                      style={iconColor}
                    />
                    <div>
                      <strong>Location</strong>
                      <p>{job.location?.name || "Not Specified"}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-lg-4" key="experience">
                  <div className="detail-item">
                    <FontAwesomeIcon
                      icon={faBriefcase}
                      className="detail-icon"
                      style={iconColor}
                    />
                    <div>
                      <strong>Experience</strong>
                      <p>{job.experience_level || "Any"}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-lg-4" key="job-type">
                  <div className="detail-item">
                    <FontAwesomeIcon
                      icon={faUserTie}
                      className="detail-icon"
                      style={iconColor}
                    />
                    <div>
                      <strong>Job Type</strong>
                      <p>{job.occupation_type || "N/A"}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-lg-4" key="work-model">
                  <div className="detail-item">
                    <FontAwesomeIcon
                      icon={faUsers}
                      className="detail-icon"
                      style={iconColor}
                    />
                    <div>
                      <strong>Work Model</strong>
                      <p>{job.occupation_option || "N/A"}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-lg-4" key="category">
                  <div className="detail-item">
                    <FontAwesomeIcon
                      icon={faTag}
                      className="detail-icon"
                      style={iconColor}
                    />
                    <div>
                      <strong>Category</strong>
                      <p>{job.category?.name || "General"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Job Description Sections */}
            <Card className="p-4 mb-4">
              <div
                className="prose"
                dangerouslySetInnerHTML={createMarkup(
                  job.description || defaultContent.description
                )}
              />

              <h3 className="section-title mt-4">Required Skills</h3>
              <div
                className="prose"
                dangerouslySetInnerHTML={createMarkup(
                  job.skills || defaultContent.skills
                )}
              />

              <h3 className="section-title mt-4">
                Why You'll Love Working Here
              </h3>
              <div
                className="prose"
                dangerouslySetInnerHTML={createMarkup(
                  job.perks || defaultContent.perks
                )}
              />
            </Card>
          </Col>

          {/* Sidebar */}
          <Col lg={4}>
            <Card className="p-4 position-sticky" style={{ top: "20px" }}>
              <div className="text-center mb-3">
                <div className="company-logo-sidebar d-flex align-items-center justify-content-center rounded mx-auto mb-2 bg-light">
                  <FontAwesomeIcon
                    icon={faBuilding}
                    className="fa-2x "
                    style={iconColor}
                  />
                </div>
                <h5 className="mb-1">
                  {job.company?.name || "Unknown Company"}
                </h5>
                <p className="text-muted small">
                  {job.company?.industry || "N/A"}
                </p>
              </div>
              <div className="company-details-sidebar">
                <p>
                  <strong>
                    <FontAwesomeIcon
                      icon={faUsers}
                      className="me-2 "
                      style={iconColor}
                    />
                    Company Size:
                  </strong>{" "}
                  {job.company?.teamSize || "N/A"}
                </p>
                <p>
                  <strong>
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="me-2"
                      style={iconColor}
                    />
                    Address:
                  </strong>{" "}
                  {job.company?.address || "Not Specified"}
                </p>
              </div>
              <Link
                to={`/company/${job.company?.id}`}
                className="btn btn-outline-success mt-3 w-100"
              >
                View Company Profile
              </Link>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default JobDetailPage;
