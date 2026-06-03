import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Dropdown, Badge } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../../utils/axiosClient";
import { useAuth } from "@/components/AuthContext";
import LoadingSpinner from "../../components/LoadingSpinner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faDollarSign,
  faLayerGroup,
  faClock,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

const FilterBar = ({ locations, categories, filters, onFilterChange }) => {
  const salaryOptions = [
    "All",
    "Negotiable",
    "Up to $1000",
    "$1000 - $1500",
    "$1500 - $2000",
    "Over $2000",
  ];
  const levelOptions = [
    "All",
    "Internship",
    "Fresher",
    "Junior",
    "Mid-level",
    "Senior",
    "Leader/Manager",
  ];

  const handleSelect = (type, value) => {
    const filterValue = value === "All" ? "" : value;
    onFilterChange(type, filterValue);
  };

  return (
    <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
      <Dropdown onSelect={(value) => handleSelect("location", value)}>
        <Dropdown.Toggle
          variant="white"
          className="border d-flex align-items-center gap-2"
        >
          <FontAwesomeIcon icon={faMapMarkerAlt} className="text-muted" />
          <span className="text-muted">Location:</span>
          <span className="fw-bold">{filters.location || "All"}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu style={{ maxHeight: "300px", overflowY: "auto" }}>
          <Dropdown.Item eventKey="All">All</Dropdown.Item>
          {locations.map((loc) => (
            <Dropdown.Item key={loc.id} eventKey={loc.name}>
              {loc.name}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>

      <Dropdown onSelect={(value) => handleSelect("salary", value)}>
        <Dropdown.Toggle
          variant="white"
          className="border d-flex align-items-center gap-2"
        >
          <FontAwesomeIcon icon={faDollarSign} className="text-muted" />
          <span className="text-muted">Salary:</span>
          <span className="fw-bold">{filters.salary || "All"}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {salaryOptions.map((opt) => (
            <Dropdown.Item key={opt} eventKey={opt}>
              {opt}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>

      <Dropdown onSelect={(value) => handleSelect("level", value)}>
        <Dropdown.Toggle
          variant="white"
          className="border d-flex align-items-center gap-2"
        >
          <FontAwesomeIcon icon={faLayerGroup} className="text-muted" />
          <span className="text-muted">Level:</span>
          <span className="fw-bold">{filters.level || "All"}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {levelOptions.map((opt) => (
            <Dropdown.Item key={opt} eventKey={opt}>
              {opt}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>

      <Dropdown onSelect={(value) => handleSelect("category", value)}>
        <Dropdown.Toggle
          variant="white"
          className="border d-flex align-items-center gap-2"
        >
          <FontAwesomeIcon icon={faLayerGroup} className="text-muted" />
          <span className="text-muted">Category:</span>
          <span className="fw-bold">{filters.category || "All"}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item eventKey="All">All</Dropdown.Item>
          {categories.map((cat) => (
            <Dropdown.Item key={cat.id} eventKey={cat.name}>
              {cat.name}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
};

const JobCard = ({ job, appliedAt, onViewJob }) => {
  const navigate = useNavigate();
  const appliedDate = appliedAt
    ? new Date(appliedAt).toLocaleDateString()
    : null;

  const handleCardClick = () => navigate(`/jobs/${job.id}`);

  return (
    <Card
      className="h-100 border-0 shadow-sm hover-shadow"
      style={{ borderRadius: "12px" }}
    >
      <Card.Body className="p-3 d-flex flex-column">
        <div
          className="d-flex align-items-start gap-3 flex-grow-1"
          style={{ cursor: "pointer" }}
          onClick={handleCardClick}
        >
          <div
            className="d-flex align-items-center justify-content-center rounded"
            style={{
              width: "50px",
              height: "50px",
              backgroundColor: "#198754",
              flexShrink: 0,
              border: "1px solid #eee",
            }}
          >
            <span className="fw-bold text-white">
              {job.company ? job.company.name.substring(0, 1) : "C"}
            </span>
          </div>
          <div className="flex-grow-1">
            <Card.Title
              className="fs-6 fw-bold mb-1 text-truncate-2"
              style={{ minHeight: "48px" }}
            >
              {job.title}
            </Card.Title>
            <Card.Text className="text-muted small mb-2">
              {job.company ? job.company.name : "Unknown Company"}
            </Card.Text>
            {appliedDate && (
              <div className="text-success small d-flex align-items-center gap-2">
                <FontAwesomeIcon icon={faClock} />
                <span>Applied on {appliedDate}</span>
              </div>
            )}
          </div>
        </div>
        <div className="mt-2 pt-2 border-top d-flex justify-content-between align-items-center">
          <div className="d-flex flex-wrap gap-2 text-secondary small">
            <span className="bg-light-gray px-2 py-1 rounded">
              {job.salary || "Negotiable"}
            </span>
            <span
              className="bg-light-gray px-2 py-1 rounded text-truncate"
              style={{ maxWidth: "150px" }}
            >
              {job.location ? job.location.name : "Unknown Location"}
            </span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Badge bg="success" className="d-flex align-items-center gap-1">
              <FontAwesomeIcon icon={faCheckCircle} />
              <span>Applied</span>
            </Badge>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewJob();
              }}
              className="btn btn-outline-success btn-sm"
            >
              View Job
            </button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

const AppliedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [allLocations, setAllLocations] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    salary: "",
    level: "",
    category: "",
  });

  const fetchFilterData = async () => {
    try {
      const [locationsRes, categoriesRes] = await Promise.all([
        axiosClient.get("locations"),
        axiosClient.get("categories"),
      ]);

      const locationsData = locationsRes.data?.data || locationsRes.data || [];
      if (Array.isArray(locationsData)) {
        setAllLocations(locationsData);
      }

      const categoriesData =
        categoriesRes.data?.data || categoriesRes.data || [];
      if (Array.isArray(categoriesData)) {
        setAllCategories(categoriesData);
      }
    } catch (err) {
      console.error("Error fetching filter data:", err);
    }
  };

  const fetchAppliedJobs = () => {
    setLoading(true);
    axiosClient
      .get(`/applications/user/${user.id}`)
      .then((response) => {
        const applications = response.data?.data || response.data || [];
        const jobsWithApplicationInfo = applications
          .map((application) => {
            if (!application.occupation) return null;
            return {
              ...application.occupation,
              applicationId: application.id,
              appliedAt: application.created_at,
            };
          })
          .filter(Boolean);
        setJobs(jobsWithApplicationInfo);
      })
      .catch((err) => {
        console.error("Failed to fetch applied jobs", err);
        setError("Failed to fetch applied jobs. Please try again later.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAppliedJobs();
    fetchFilterData();
  }, []);

  const handleFilterChange = (type, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [type]: value,
    }));
  };

  const filteredJobs = jobs.filter((job) => {
    if (!job) return false;
    if (
      filters.location &&
      filters.location !== "All" &&
      job.location?.name !== filters.location
    )
      return false;
    if (
      filters.salary &&
      filters.salary !== "All" &&
      job.salary !== filters.salary
    )
      return false;
    if (
      filters.level &&
      filters.level !== "All" &&
      job.experience_level !== filters.level
    )
      return false;
    if (
      filters.category &&
      filters.category !== "All" &&
      job.category?.name !== filters.category
    )
      return false;
    return true;
  });

  if (loading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <section className="bg-white py-5">
      <Container className="py-5 bg-white p-4 rounded-4 shadow-sm position-relative">
        <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-3">
          <div className="d-flex align-items-center gap-3">
            <h2 className="text-success fw-bold m-0">Applied Jobs</h2>
            <div className="vr" style={{ height: "30px" }}></div>
            <div className="d-flex align-items-center gap-2">
              <div
                className="border border-success border-2 rounded-circle p-1 d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px", fontSize: "14px" }}
              >
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="text-success"
                />
              </div>
              <div className="d-flex flex-column" style={{ lineHeight: "1.1" }}>
                <small
                  className="d-block text-muted"
                  style={{ fontSize: "10px" }}
                >
                  Your submitted
                </small>
                <span className="fw-bold" style={{ fontSize: "14px" }}>
                  Applications
                </span>
              </div>
            </div>
          </div>
          <Link to="/all-jobs" className="btn btn-outline-success btn-sm">
            Find more jobs
          </Link>
        </div>

        <FilterBar
          locations={allLocations}
          categories={allCategories}
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {error && <p className="text-center text-danger">{error}</p>}

        {!loading &&
          !error &&
          (filteredJobs.length > 0 ? (
            <Row className="g-4">
              {filteredJobs.map((job) => (
                <Col key={`${job.applicationId}-${job.id}`} md={6} lg={4}>
                  <JobCard
                    job={job}
                    appliedAt={job.appliedAt}
                    onViewJob={() => navigate(`/jobs/${job.id}`)}
                  />
                </Col>
              ))}
            </Row>
          ) : (
            <div className="text-center py-5">
              <p className="lead">
                {jobs.length > 0
                  ? "No jobs match your current filters."
                  : "You have not applied to any jobs yet."}
              </p>
              {jobs.length === 0 && (
                <p>Start applying to positions that match your interests!</p>
              )}
              {jobs.length === 0 && (
                <Link to="/all-jobs" className="btn btn-success mt-3">
                  Find Jobs
                </Link>
              )}
            </div>
          ))}
      </Container>
    </section>
  );
};

export default AppliedJobs;
