import React, { useState, useEffect, useRef } from "react";
import "@assets/css/searchbar.css";
import { Container, Row, Col, Form, InputGroup, Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import axiosClient from "@/utils/axiosClient";
import { useNavigate } from "react-router-dom";

const SearchBar = ({ onSearch }) => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  
  // State for location input and dropdown
  const [locationInput, setLocationInput] = useState("");
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [allLocations, setAllLocations] = useState([]);
  const [filteredLocations, setFilteredLocations] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const locationRef = useRef(null);

  // Effect to handle clicks outside the location dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setIsLocationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Effect to fetch all locations once on component mount
  useEffect(() => {
    const fetchLocations = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get('locations');
        // Handle both paginated and non-paginated responses
        const locationsData = response.data?.data || response.data || [];
        if (Array.isArray(locationsData)) {
          setAllLocations(locationsData);
        }
      } catch (error) {
        console.error('Error fetching locations:', error.toJSON ? error.toJSON() : error);
        setError('Could not fetch locations');
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  // Effect to filter locations based on user input
  useEffect(() => {
    if (locationInput === "") {
      setFilteredLocations(allLocations);
    } else {
      const lowercasedInput = locationInput.toLowerCase();
      const filtered = allLocations.filter(loc =>
        loc.name.toLowerCase().includes(lowercasedInput)
      );
      setFilteredLocations(filtered);
    }
  }, [locationInput, allLocations]);

  // Handler for form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ keyword, location: locationInput });
    } else {
      const params = new URLSearchParams();
      if (keyword) params.append('keyword', keyword);
      if (locationInput) params.append('location', locationInput);
      navigate(`/jobs?${params.toString()}`);
    }
  };

  // Handler for selecting a location from the dropdown
  const handleLocationSelect = (locationName) => {
    setLocationInput(locationName);
    setIsLocationOpen(false);
  };

  return (
    <div className="hero-section">
      <Container>
        <Row className="justify-content-center text-center">
          <Col md={10}>
            <h1>Your Next Career Opportunity Awaits</h1>
            <p>
              Search over 100,000+ latest jobs from top companies in
              Vietnam
            </p>
          </Col>
        </Row>
        <Row className="mt-4 justify-content-center">
          <Col md={12}>
            <Form
              onSubmit={handleSearch}
              className="search-bar-wrapper mx-auto"
            >
              <InputGroup>
                <InputGroup.Text>
                  <FontAwesomeIcon icon={faSearch} />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Job title, company, or position..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </InputGroup>
              
              <div className="location-input-group" ref={locationRef}>
                <InputGroup.Text>
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                </InputGroup.Text>
                <div className="custom-select-wrapper">
                   <Form.Control
                      type="text"
                      placeholder="All locations"
                      value={locationInput}
                      onChange={(e) => setLocationInput(e.target.value)}
                      onFocus={() => setIsLocationOpen(true)}
                  />
                  {isLocationOpen && (
                    <div className="custom-options">
                      <div
                        className="custom-option"
                        onMouseDown={() => handleLocationSelect("")}
                      >
                        All locations
                      </div>
                      {filteredLocations.map((loc) => (
                        <div
                          key={loc.id}
                          className="custom-option"
                          onMouseDown={() => handleLocationSelect(loc.name)}
                        >
                          {loc.name}
                        </div>
                      ))}
                      {filteredLocations.length === 0 && locationInput !== "" && (
                        <div className="custom-option disabled">
                          Location not found
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <Button variant="success" type="submit" className="btn-search">
                Search
              </Button>
            </Form>
            {error && (
              <p className="text-danger mt-2 text-center">Error: {error}</p>
            )}
          </Col>
        </Row>
        <div className="popular-keywords text-center">
          <span>Top Searches:</span>
          <a href="/jobs?keyword=Java">Java</a>
          <a href="/jobs?keyword=ReactJS">ReactJS</a>
          <a href="/jobs?keyword=Tester">Tester</a>
          <a href="/jobs?keyword=NodeJS">NodeJS</a>
        </div>
      </Container>
    </div>
  );
};

export default SearchBar;