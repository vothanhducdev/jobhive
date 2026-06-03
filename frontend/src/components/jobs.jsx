import React, { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Dropdown,
} from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilter,
  faChevronLeft,
  faChevronRight,
  faBolt,
  faHeart as faHeartSolid,
  faMapMarkerAlt,
  faDollarSign,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import "@assets/css/jobs.css";
import axiosClient from "../utils/axiosClient";
import LoadingSpinner from "./LoadingSpinner";

// --- UTILITY: STRING TO COLOR ---
const stringToColor = (str) => {
  if (!str) return '#ccc';
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = hash % 360;
  return `hsl(${h}, 60%, 75%)`;
};

import JobActions from './JobActions';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

// --- COMPONENT: JOB CARD ---
const JobCard = ({ job, onMouseEnter, onSave, onApply, isSaved, onClick }) => {
  return (
    <Card
      className="h-100 border-0 shadow-sm hover-shadow"
      style={{ borderRadius: "12px" }}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
    >
      <Card.Body className="p-3">
        <div className="d-flex align-items-start gap-3 flex-grow-1">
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
              {job.company ? job.company.name.substring(0, 1) : 'C'}
            </span>
          </div>
          <div className="flex-grow-1">
            <div className="d-flex gap-2 mb-1">
            </div>
            <Card.Title
              className="fs-6 fw-bold mb-1 text-truncate-2"
              style={{ minHeight: "48px" }}
            >
              {job.title}
            </Card.Title>
            <Card.Text className="text-muted small mb-2">
              {job.company ? job.company.name : 'Unknown Company'}
            </Card.Text>
          </div>
        </div>
        <div className="mt-2 pt-2 border-top d-flex justify-content-between align-items-center">
          <div className="d-flex flex-wrap gap-2 text-secondary small">
            <span className="bg-light-gray px-2 py-1 rounded">
              {job.salary}
            </span>
            <span
              className="bg-white px-2 py-1 rounded text-truncate"
              style={{ maxWidth: "150px" }}
            >
              {job.location ? job.location.name : 'Unknown Location'}
            </span>
          </div>
          <JobActions job={job} onSave={onSave} onApply={onApply} isSaved={isSaved} />
        </div>
      </Card.Body>
    </Card>
  );
};

JobCard.propTypes = {
      job: PropTypes.shape({
          id: PropTypes.number.isRequired,
          title: PropTypes.string.isRequired,
          company: PropTypes.shape({
              name: PropTypes.string,
              logo_color: PropTypes.string,
          }),
          salary: PropTypes.string,
          description: PropTypes.string,
          location: PropTypes.shape({
              name: PropTypes.string,
          }),
      }).isRequired,};

// --- 3. COMPONENT: FILTER BAR ---
const FilterBar = ({ locations, categories, filters, onFilterChange }) => {
  const salaryOptions = [
    "All", "Negotiable", "Up to $1000", "$1000 - $1500", "$1500 - $2000", "Over $2000"
  ];
  const levelOptions = [
    "All", "Internship", "Fresher", "Junior", "Mid-level", "Senior", "Leader/Manager"
  ];

  const handleSelect = (type, value) => {
    // Treat 'All' as an empty string to remove the filter
    const filterValue = value === "All" ? "" : value;
    onFilterChange(type, filterValue);
  };
  
  return (
    <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
      {/* Location Filter */}
      <Dropdown onSelect={(value) => handleSelect('location', value)}>
        <Dropdown.Toggle variant="white" className="border d-flex align-items-center gap-2">
          <FontAwesomeIcon icon={faMapMarkerAlt} className="text-muted" />
          <span className="text-muted">Location:</span>
          <span className="fw-bold">{filters.location || 'All'}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu style={{maxHeight: '300px', overflowY: 'auto'}}>
          <Dropdown.Item eventKey="All">All</Dropdown.Item>
          {locations.map(loc => (
            <Dropdown.Item key={loc.id} eventKey={loc.name}>{loc.name}</Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>

      {/* Salary Filter */}
      <Dropdown onSelect={(value) => handleSelect('salary', value)}>
        <Dropdown.Toggle variant="white" className="border d-flex align-items-center gap-2">
          <FontAwesomeIcon icon={faDollarSign} className="text-muted" />
          <span className="text-muted">Salary:</span>
          <span className="fw-bold">{filters.salary || 'All'}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {salaryOptions.map(opt => (
            <Dropdown.Item key={opt} eventKey={opt}>{opt}</Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>

      {/* Level Filter */}
      <Dropdown onSelect={(value) => handleSelect('level', value)}>
        <Dropdown.Toggle variant="white" className="border d-flex align-items-center gap-2">
          <FontAwesomeIcon icon={faLayerGroup} className="text-muted" />
          <span className="text-muted">Level:</span>
          <span className="fw-bold">{filters.level || 'All'}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {levelOptions.map(opt => (
            <Dropdown.Item key={opt} eventKey={opt}>{opt}</Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>

      {/* Category Filter */}
      <Dropdown onSelect={(value) => handleSelect('category', value)}>
        <Dropdown.Toggle variant="white" className="border d-flex align-items-center gap-2">
          <FontAwesomeIcon icon={faLayerGroup} className="text-muted" />
          <span className="text-muted">Category:</span>
          <span className="fw-bold">{filters.category || 'All'}</span>
        </Dropdown.Toggle>
        <Dropdown.Menu>
        <Dropdown.Item eventKey="All">All</Dropdown.Item>
          {categories.map(cat => (
            <Dropdown.Item key={cat.id} eventKey={cat.name}>{cat.name}</Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
};

// --- COMPONENT: JOB DETAIL POPUP ---
const JobDetailPopup = ({ job, position, onMouseLeave, onMouseEnter }) => {
  if (!job || !position.visible) return null;

  return (
    <div
      className="featured-job-detail-popup" // Reusing styles from FeaturedBrands.css
      style={{ top: position.top, left: position.left, width: '360px' }}
      onMouseLeave={onMouseLeave}
      onMouseEnter={onMouseEnter}
    >
      <div className="popup-header">
          <div
              className="d-flex align-items-center justify-content-center rounded popup-logo"
              style={{
                  backgroundColor: '#17a2b8',
              }}
          >
              <span className="fw-bold text-white">
                  {job.company ? job.company.name.substring(0, 1) : 'C'}
              </span>
          </div>
          <div>
              <h5 className="popup-company-name">{job.title}</h5>
              <p className="popup-company-industry">{job.company ? job.company.name : 'Unknown Company'}</p>
          </div>
      </div>
      <div className="popup-content">
        <p className="popup-description text-truncate-3">
            {job.description || 'No detailed description for this job.'}
        </p>
        <div className="d-flex flex-wrap gap-2 text-secondary small mt-3">
            <span className="bg-light-gray px-2 py-1 rounded">
              {job.salary}
            </span>
            <span
              className="bg-light-gray px-2 py-1 rounded text-truncate"
              style={{ maxWidth: "150px" }}
            >
              {job.location ? job.location.name : 'Unknown Location'}
            </span>
          </div>
      </div>
      <div className="popup-footer">
          <Link to={`/jobs/${job.id}`} className="view-all-jobs-btn">View Details & Apply</Link>
      </div>
    </div>
  );
};

JobDetailPopup.propTypes = {
    job: PropTypes.object,
    position: PropTypes.object.isRequired,
    onMouseLeave: PropTypes.func.isRequired,
    onMouseEnter: PropTypes.func.isRequired,
};
// --- 4. MAIN COMPONENT ---
const Jobs = React.forwardRef(({ companyFilter, setCompanyFilter, keyword, location }, ref) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // State for filters
  const [allLocations, setAllLocations] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    salary: '',
    level: '',
    category: '',
  });

  // --- POPUP STATE ---
  const [hoveredJob, setHoveredJob] = useState(null);
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0, visible: false });
  const hoverTimeoutRef = useRef(null);
  const containerRef = useRef(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    if (user) {
      axiosClient.get('/savedoccupations')
        .then(response => {
          setSavedJobs(response.data.data.map(item => item.occupation_id));
        })
        .catch(error => {
          console.error('Failed to fetch saved jobs', error);
        });
    }
  }, [user]);

  useEffect(() => {
    // Sync location prop with filter state
    handleFilterChange('location', location || '');
  }, [location]);

  const handleSaveJob = (job) => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (savedJobs.includes(job.id)) {
      // Unsave the job
      axiosClient.delete(`/savedoccupations/${job.id}`)
        .then(() => {
          setSavedJobs(savedJobs.filter(id => id !== job.id));
        })
        .catch(error => {
          console.error('Failed to unsave job', error);
        });
    } else {
      // Save the job
      axiosClient.post('/savedoccupations', { occupation_id: job.id })
        .then(() => {
          setSavedJobs([...savedJobs, job.id]);
        })
        .catch(error => {
          console.error('Failed to save job', error);
        });
    }
  };

  const handleApplyJob = (job) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/jobs/${job.id}/apply`);
  };
  // Fetch locations and categories for filter dropdowns
  useEffect(() => {
    const fetchFilterData = async () => {
      try {
        const [locationsRes, categoriesRes] = await Promise.all([
          axiosClient.get('locations'),
          axiosClient.get('categories')
        ]);
        
        const locationsData = locationsRes.data?.data || locationsRes.data || [];
        if (Array.isArray(locationsData)) {
          setAllLocations(locationsData);
        }

        const categoriesData = categoriesRes.data?.data || categoriesRes.data || [];
        if (Array.isArray(categoriesData)) {
            setAllCategories(categoriesData);
        }

      } catch (err) {
        console.error("Error fetching filter data:", err);
      }
    };
    fetchFilterData();
  }, []);

  // Fetch jobs when filters or page change
  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError(null); 
      try {
        const params = { 
            page: currentPage,
            company: companyFilter,
            keyword: keyword,
            location: filters.location,
            salary: filters.salary,
            level: filters.level,
            category: filters.category,
        };

        const response = await axiosClient.get('occupations', { params });
        setJobs(response.data.data);
        setTotalPages(response.data.meta ? response.data.meta.last_page : 1);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to fetch jobs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [companyFilter, keyword, filters, currentPage]);
  
  // Handler for updating filters
  const handleFilterChange = (type, value) => {
    setCurrentPage(1); // Reset page to 1 when filters change
    setFilters(prevFilters => ({
        ...prevFilters,
        [type]: value
    }));
  };


  // --- POPUP LOGIC ---
  const handleCardMouseEnter = (job, event) => {
      if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
      }
      if (!containerRef.current || !event.currentTarget) return;

      const cardRect = event.currentTarget.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      // Position popup to the right of the card
      const leftPosition = cardRect.right - containerRect.left + 15;

      setPopupPosition({
          top: cardRect.top - containerRect.top,
          left: leftPosition,
          visible: true,
      });

      setHoveredJob(job);
  };

  const handleMouseLeave = () => {
      hoverTimeoutRef.current = setTimeout(() => {
          setPopupPosition({ ...popupPosition, visible: false });
          setHoveredJob(null);
      }, 200);
  };

  const handlePopupMouseEnter = () => {
      if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
      }
  }

  if (error) {
    return <p className="text-center text-danger">{error}</p>;
  }

  return (
    <section 
      className="bg-white" 
      ref={ref} // Attach the forwarded ref here
      onMouseLeave={handleMouseLeave}
    >
      <Container className="py-5 bg-white p-4 rounded-4 shadow-sm position-relative" ref={containerRef}>
        <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-3">
          <div className="d-flex align-items-center gap-3">
            <h2 className="text-success fw-bold m-0">Best Jobs</h2>
            <div className="vr" style={{ height: "30px" }}></div>
            <div className="d-flex align-items-center gap-2">
              <div
                className="border border-success border-2 rounded-circle p-1 d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px", fontSize: "14px" }}
              >
                <FontAwesomeIcon icon={faBolt} className="text-success" />
              </div>
              <div className="d-flex flex-col" style={{ lineHeight: "1.1" }}>
                <small className="d-block text-muted" style={{ fontSize: "10px" }}>
                  Recommended by
                </small>
                <span className="fw-bold" style={{ fontSize: "14px" }}>
                  JOBHIVE<span className="text-success"></span>
                </span>
              </div>
            </div>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Link to="/all-jobs" className="text-decoration-none text-dark fw-bold me-2">
              View All
            </Link>
            <Button variant="outline-secondary" className="rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: "30px", height: "30px" }}>
              <FontAwesomeIcon icon={faChevronLeft} />
            </Button>
            <Button variant="outline-secondary" className="rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: "30px", height: "30px" }}>
              <FontAwesomeIcon icon={faChevronRight} />
            </Button>
          </div>
        </div>
        
        {companyFilter && (
            <div className="d-flex justify-content-center mb-3">
                <Badge bg="secondary" className="p-2 fs-6">
                    Jobs at {companyFilter}
                    <Button variant="close" aria-label="Clear filter" onClick={() => setCompanyFilter(null)} className="ms-2" />
                </Badge>
            </div>
        )}

        <FilterBar 
          locations={allLocations} 
          categories={allCategories} 
          filters={filters} 
          onFilterChange={handleFilterChange} 
        />

        {loading ? <LoadingSpinner /> : (
            <Row className="g-4">
              {jobs.length > 0 ? jobs.map((job) => (
                  <Col key={job.id} md={6} lg={4}>
                      <JobCard 
                          job={job} 
                          onMouseEnter={(e) => handleCardMouseEnter(job, e)} 
                          onSave={handleSaveJob} 
                          onApply={handleApplyJob} 
                          isSaved={savedJobs.includes(job.id)} 
                          onClick={() => navigate(`/jobs/${job.id}`)}
                      />
                  </Col>              )) : <p className="text-center">No jobs found.</p>}
            </Row>
        )}

        {/* --- JOB DETAIL POPUP --- */}
        <JobDetailPopup
            job={hoveredJob}
            position={popupPosition}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handlePopupMouseEnter}
        />

        <div className="d-flex justify-content-center align-items-center mt-5">
          <Button variant="outline-success" className="rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: "38px", height: "38px" }} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}>
            <FontAwesomeIcon icon={faChevronLeft} />
          </Button>
          <span className="mx-4 text-muted fw-bold">
            Page {currentPage} / {totalPages}
          </span>
          <Button variant="outline-success" className="rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: "38px", height: "38px" }} onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
            <FontAwesomeIcon icon={faChevronRight} />
          </Button>
        </div>
      </Container>
    </section>
  );
});

Jobs.propTypes = {
    companyFilter: PropTypes.string,
    setCompanyFilter: PropTypes.func,
    keyword: PropTypes.string,
    location: PropTypes.string,
};

Jobs.defaultProps = {
    companyFilter: '',
    keyword: '',
    location: '',
    setCompanyFilter: () => {},
};

export default Jobs;