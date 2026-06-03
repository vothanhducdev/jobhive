import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { Container, Row, Col } from "react-bootstrap";
import {
  faCalculator,
  faLocation,
  faPager,
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <>
      <Container
        fluid
        className="bg-body-tertiary mt-5"
      >
        <Row className="p-4">
          <Col style={{ fontSize: "14px" }} className="col-md-8">
            <div>
              <h4>Jobhive Vietnam Joint Stock Company</h4>
            </div>
            <div>
              <FontAwesomeIcon
                icon={faCalculator}
                size="sm"
                style={{ marginRight: "5px", color: "rgb(0,177,79)" }}
              />
              Business Registration Certificate No.: <strong>0107307178</strong>
              , issued on 21/01/2016, amended for the 17th time on 03/04/2025 by
              the Hanoi Department of Finance
            </div>
            <div>
              <FontAwesomeIcon
                icon={faPager}
                size="sm"
                style={{ marginRight: "5px", color: "rgb(0,177,79)" }}
              />
              Employment Service Operation License No.:{" "}
              <strong>44/2024/SLĐTBXH-GP</strong>
            </div>
            <div>
              <FontAwesomeIcon
                icon={faLocation}
                size="sm"
                style={{ marginRight: "5px", color: "rgb(0,177,79)" }}
              />
              Hanoi Headquarters:{" "}
              <strong>
                FS Building – GoldSeason, No. 47 Nguyen Tuan Street, Thanh Xuan
                Ward, Hanoi City, Vietnam
              </strong>
            </div>
            <div>
              <FontAwesomeIcon
                icon={faLocation}
                size="sm"
                style={{ marginRight: "5px", color: "rgb(0,177,79)" }}
              />
              Ho Chi Minh City Branch:{" "}
              <strong>
                Dali Building, 24C Phan Dang Luu Street, Gia Dinh Ward, Ho Chi
                Minh City
              </strong>
            </div>
          </Col>
          <Col className="col-md-4 text-center gap-3 d-flex flex-column align-items-center">
            <Row>
              <div>
                <h6>Download Application</h6>
              </div>
              <div>
                <a href="https://apps.apple.com/us/app/topcv-t%C3%ACm-vi%E1%BB%87c-l%C3%A0m-ph%C3%B9-h%E1%BB%A3p/id1455928592">
                  <img
                    src="/src/assets/img/app-store-badge.png"
                    alt="App Store"
                    style={{ width: "120px", marginRight: "10px" }}
                  />
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.topcv">
                  <img
                    src="/src/assets/img/google-play-badge.png"
                    alt="Google Play"
                    style={{ width: "120px" }}
                  />
                </a>
              </div>
            </Row>
            <Row>
              <h6>Jobhive Community</h6>
              <div>
                <a href="https://www.facebook.com/topcvcomvn" target="_blank">
                  <FontAwesomeIcon
                    icon={faFacebook}
                    size="lg"
                    style={{ color: "rgb(51,51,51)", marginRight: "10px" }}
                  />
                </a>
                <a
                  href="https://www.linkedin.com/company/topcv-com-vn/"
                  target="_blank"
                >
                  <FontAwesomeIcon
                    icon={faLinkedin}
                    size="lg"
                    style={{ color: "rgb(51,51,51)", marginRight: "10px" }}
                  />
                </a>
                <a href="https://www.youtube.com/c/TopCVcomvn" target="_blank">
                  <FontAwesomeIcon
                    icon={faYoutube}
                    size="lg"
                    style={{ color: "rgb(51,51,51)" }}
                  />
                </a>
              </div>
            </Row>
          </Col>
        </Row>
        <div className="text-center mb-3">
          <span>© 2014-2025 Jobhive Vietnam JSC. All rights reserved.</span>
        </div>
      </Container>
    </>
  );
};

export default Footer;
