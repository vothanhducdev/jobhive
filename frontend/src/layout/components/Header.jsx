import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList, faSave, faSearch } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "@/components/AuthContext";
import UserProfile from "./UserProfile";
import { Container, Nav, Navbar, NavDropdown, Image } from "react-bootstrap";
import SignInSignUpButton from "./SignInSignUpButton";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary px-3 py-2 mb-3">
        <Container fluid>
          <Navbar.Brand href="/">
            <Image
              src="/src/assets/img/brand-logo.jpg"
              style={{ width: "50%" }}
            />
            <p
              style={{
                fontSize: "12px",
                color: "rgb(51, 51, 51)",
              }}
            >
              Build on advantages – connect to success
            </p>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0 gap-5"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              {user ? (
                <>
                  <NavDropdown
                    title={
                      <span
                        onClick={(e) => {
                          if (e.target.closest(".dropdown-toggle")) return;
                          navigate("/jobs");
                        }}
                        style={{
                          cursor: "pointer",
                        }}
                      >
                        Jobs
                      </span>
                    }
                    id="navbarScrollingDropdown"
                  >
                    <NavDropdown.Item href="/jobs">
                      <FontAwesomeIcon
                        style={{ color: "rgb(0,177,79)" }}
                        icon={faSearch}
                        size="xs"
                      />{" "}
                      Looking for jobs
                    </NavDropdown.Item>
                    <NavDropdown.Item href="/saved-jobs">
                      <FontAwesomeIcon
                        style={{ color: "rgb(0,177,79)" }}
                        icon={faSave}
                        size="xs"
                      />{" "}
                      Saved Jobs
                    </NavDropdown.Item>
                    <NavDropdown.Item href="/applied-jobs">
                      <FontAwesomeIcon
                        style={{ color: "rgb(0,177,79)" }}
                        icon={faList}
                        size="xs"
                      />{" "}
                      Applied jobs
                    </NavDropdown.Item>
                  </NavDropdown>
                </>
              ) : (
                <Nav.Link href="/jobs" className="nav-link-custom">
                  Jobs
                </Nav.Link>
              )}
              <Nav.Link href="/about-us" className="nav-link-custom">
                About Us
              </Nav.Link>
              <Nav.Link href="/#contact">Contact</Nav.Link>
            </Nav>
            <Nav>
              {user ? (
                <UserProfile user={user} logout={logout} />
              ) : (
                <SignInSignUpButton />
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
