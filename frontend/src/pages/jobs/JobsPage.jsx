import React from "react";
import { useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";
import JobFilter from "./Jobfilter";

import SearchBar from "@/layout/components/searchbar";

const JobsPage = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const keyword = params.get("keyword");
  const locationParam = params.get("location");

  return (
    <div className="bg-light-gray">
      <SearchBar />
      <Container className="py-5">
        <h1 className="mb-4">Search Results</h1>
        <p>
          Showing results for keyword: <strong>{keyword || "All"}</strong> at
          location: <strong>{locationParam || "All"}</strong>
        </p>
        {/* Render the Jobs component with props from URL */}
        <JobFilter keyword={keyword} location={locationParam} />
      </Container>
    </div>
  );
};

export default JobsPage;
