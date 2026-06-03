import React from "react";
import Jobs from "../../components/jobs";

const JobFilter = ({ keyword, location }) => {
  return <Jobs keyword={keyword} location={location} />;
};

export default JobFilter;
