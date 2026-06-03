import React, { useState, useRef } from "react";
import Banner from "@/components/banner";
import Jobs from "@/components/jobs";
import Feedbacks from "@/components/Feedbacks";
import FeaturedBrands from "@/components/FeaturedBrands";
import TopCategories from "@/components/TopCategories";
import CredibilityBanner from "@/components/CredibilityBanner";
import SearchBar from "@/layout/components/searchbar";
import ContactSection from "@/components/ContactSection";
import PressMediaSection from "@/components/PressMediaSection";

const Home = () => {
  const [companyFilter, setCompanyFilter] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const jobsRef = useRef(null);

  const handleSearch = ({ keyword, location }) => {
    setSearchKeyword(keyword);
    setSearchLocation(location);
    if (jobsRef.current) {
      jobsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} />
      <Banner jobsRef={jobsRef} />
      <Jobs
        ref={jobsRef}
        companyFilter={companyFilter}
        setCompanyFilter={setCompanyFilter}
        keyword={searchKeyword}
        location={searchLocation}
      />
      <section>
        <FeaturedBrands />
      </section>
      <TopCategories />
      <CredibilityBanner />
      <PressMediaSection />
      <Feedbacks />
      <section id="contact">
        <ContactSection title="Contact Our Team" />
      </section>
    </>
  );
};

export default Home;
