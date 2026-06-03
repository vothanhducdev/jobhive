import { Container, Nav, Navbar, Image } from "react-bootstrap";
import UserProfile from "./UserProfile";
import SignInSignUpButton from "./SignInSignUpButton";
import { useAuth } from "@/components/AuthContext";
import AdminUserProfile from "./AdminUserProfile";

const AdminHeader = () => {
  const { user, isAdmin, logout } = useAuth();
  return (
    <>
      <Navbar expand="lg" className="bg-body-secondary px-3 py-2 mb-3">
        <Container fluid>
          <Navbar.Brand href="/admin">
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
              className="me-auto my-2 my-lg-0 gap-4"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              <Nav.Link href="/admin/jobs" className="nav-link-custom" active>
                Jobs
              </Nav.Link>
              <Nav.Link href="/admin/applied-jobs" className="nav-link-custom">
                Applied-Jobs
              </Nav.Link>
              <Nav.Link href="/admin/categories" className="nav-link-custom">
                Categories
              </Nav.Link>
              <Nav.Link href="/admin/companies" className="nav-link-custom">
                Companies
              </Nav.Link>
              <Nav.Link href="/admin/locations" className="nav-link-custom">
                Locations
              </Nav.Link>
              <Nav.Link href="/admin/feedbacks" className="nav-link-custom">
                Feedbacks
              </Nav.Link>
              <Nav.Link href="/admin/users" className="nav-link-custom">
                Users
              </Nav.Link>
            </Nav>
            <Nav>
              {user ? (
                !isAdmin ? (
                  <UserProfile user={user} logout={logout} />
                ) : (
                  <AdminUserProfile user={user} logout={logout} />
                )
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

export default AdminHeader;
