import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Dropdown } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../../utils/axiosClient";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../components/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faDollarSign,
  faLayerGroup,
  faHeart,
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

const JobCard = ({ job, onUnsave, onApply }) => {
  const navigate = useNavigate();

  const handleRemoveClick = (e) => {
    e.stopPropagation();
    onUnsave();
  };

  const handleApplyClick = (e) => {
    e.stopPropagation();
    onApply();
  };

  return (
    <Card
      className="h-100 border-0 shadow-sm hover-shadow"
      style={{ borderRadius: "12px" }}
    >
      <Card.Body className="p-3 d-flex flex-column">
        <div
          className="d-flex align-items-start gap-3 flex-grow-1"
          style={{ cursor: "pointer" }}
          onClick={() => navigate(`/jobs/${job.id}`)}
        >
          <div
            className="d-flex align-items-center justify-content-center rounded"
            style={{
              width: "50px",
              height: "50px",
              backgroundColor: "#17a2b8",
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
          <div className="d-flex gap-2">
            <button
              onClick={handleRemoveClick}
              className="btn btn-outline-secondary  btn-sm"
            >
              <FontAwesomeIcon icon={faHeart} style={{ color: "green" }} />
            </button>
            <button
              onClick={handleApplyClick}
              className="btn btn-success btn-sm"
            >
              Apply
            </button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

const SavedJobs = () => {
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

  const fetchSavedJobs = () => {
    setLoading(true);
    axiosClient
      .get("/savedoccupations")
      .then((response) => {
        const savedOccupations = response.data || [];
        const jobsWithDetails = savedOccupations
          .map((saved) => saved.occupation)
          .filter(Boolean);
        setJobs(jobsWithDetails);
      })
      .catch((error) => {
        console.error("Failed to fetch saved jobs", error);
        setError("Failed to fetch saved jobs. Please try again later.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSavedJobs();
    fetchFilterData();
  }, []);

  const handleUnsaveJob = (jobId) => {
    axiosClient
      .delete(`/savedoccupations/${jobId}`)
      .then(() =>
        setJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobId))
      )
      .catch((error) => console.error("Failed to unsave job", error));
  };

  const handleApplyJob = (job) => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate(`/jobs/${job.id}/apply`);
  };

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
            <h2 className="text-success fw-bold m-0">My Saved Jobs</h2>
            <div className="vr" style={{ height: "30px" }}></div>
            <div className="d-flex align-items-center gap-2">
              <div
                className="border border-success border-2 rounded-circle p-1 d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px", fontSize: "14px" }}
              >
                <i className="fa fa-bookmark text-success"></i>
              </div>
              <div className="d-flex flex-column" style={{ lineHeight: "1.1" }}>
                <small
                  className="d-block text-muted"
                  style={{ fontSize: "10px" }}
                >
                  Your personal
                </small>
                <span className="fw-bold" style={{ fontSize: "14px" }}>
                  Job Collection
                </span>
              </div>
            </div>
          </div>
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
                <Col key={job.id} md={6} lg={4}>
                  <JobCard
                    job={job}
                    onUnsave={() => handleUnsaveJob(job.id)}
                    onApply={() => handleApplyJob(job)}
                  />
                </Col>
              ))}
            </Row>
          ) : (
            <div className="text-center py-5">
              <p className="lead">
                {jobs.length > 0
                  ? "No jobs match your current filters."
                  : "You haven't saved any jobs yet."}
              </p>
              {jobs.length === 0 && (
                <p>Start exploring and save jobs you're interested in!</p>
              )}
              {jobs.length === 0 && (
                <Link to="/all-jobs" className="btn btn-primary mt-3">
                  Find Jobs
                </Link>
              )}
            </div>
          ))}
      </Container>
    </section>
  );
};
export default SavedJobs;
