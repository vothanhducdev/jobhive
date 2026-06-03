import React from "react";
import { Carousel, Image, Container } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import "@assets/css/banner.css";

// Import local images
import bannerImg1 from "@assets/img/Gemini_Generated_Image_gaqyzpgaqyzpgaqy.png";
import bannerImg2 from "@assets/img/Gemini_Generated_Image_gaqyzpgaqyzpgaqy (1).png";
import bannerImg3 from "@assets/img/Gemini_Generated_Image_gaqyzpgaqyzpgaqy (2).png";

const bannerItems = [
  {
    id: 1,
    imageUrl: bannerImg1,
    altText: "Abstract banner with green and white colors",
    company: "Tiki",
  },
  {
    id: 2,
    imageUrl: bannerImg2,
    altText: "Abstract banner with flowing green lines",
    company: "FPT",
  },
  {
    id: 3,
    imageUrl: bannerImg3,
    altText: "Abstract banner with a circular green design",
    company: "VNG",
  },
];

/**
 * Component BannerSlider hiển thị một carousel các ảnh quảng cáo.
 * @returns {JSX.Element}
 */
const Banner = ({ jobsRef }) => {
  const handleBannerClick = () => {
    // Removed setCompanyFilter logic, only scrolling remains
    if (jobsRef && jobsRef.current) {
      jobsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="banner-section">
      <Container>
        <Carousel
          indicators={true}
          controls={true}
          className="banner-carousel"
          prevIcon={
            <span className="carousel-control-icon-wrapper">
              <FontAwesomeIcon icon={faChevronLeft} />
            </span>
          }
          nextIcon={
            <span className="carousel-control-icon-wrapper">
              <FontAwesomeIcon icon={faChevronRight} />
            </span>
          }
        >
          {bannerItems.map((item) => (
            <Carousel.Item key={item.id} onClick={handleBannerClick} style={{ cursor: 'pointer' }}>
              <Image
                className="d-block w-100 banner-image"
                src={item.imageUrl}
                alt={item.altText}
              />
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default Banner;
