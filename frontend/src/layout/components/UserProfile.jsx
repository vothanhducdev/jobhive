import { faSignOut, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "@/components/AuthContext";

import { Dropdown, Button } from "react-bootstrap";

const UserProfile = ({ user, logout }) => {
  const { isAdmin } = useAuth();
  return (
    <>
      <Dropdown align="end" variant>
        <Dropdown.Toggle
          variant="outline-success"
          id="dropdown-basic"
          style={{
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            padding: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <FontAwesomeIcon icon={faUser} size="lg" />
        </Dropdown.Toggle>

        <Dropdown.Menu
          className="p-3 text-left"
          style={{
            minWidth: "220px",
            borderColor: "rgb(0,177,79)",
          }}
        >
          <div className="d-flex flex-row">
            <div>
              {" "}
              <FontAwesomeIcon
                icon={faUser}
                size="3x"
                className="mb-2"
                style={{ color: "rgb(0,177,79)" }}
              />
            </div>

            <div>
              <h6 className="mb-1">{user.name}</h6>
              <p style={{ fontSize: "14px" }} className="mb-1 text-muted">
                Verified Account
              </p>
              <p
                style={{ fontSize: "14px" }}
                className="mb-2 text-muted"
              >{`${user.id} | ${user.email}`}</p>
            </div>
          </div>

          <Dropdown.Divider />
          {!isAdmin ? (
            <>
              <Dropdown.Item href="/saved-jobs">Saved jobs</Dropdown.Item>
              <Dropdown.Item href="/applied-jobs">Applied jobs</Dropdown.Item>
            </>
          ) : (
            <Dropdown.Item href="/admin">Admin Dashboard</Dropdown.Item>
          )}

          <Dropdown.Item
            onClick={logout}
            style={{
              textAlign: "center",
              marginTop: "10px",
            }}
          >
            <Button variant="outline-success">
              <FontAwesomeIcon icon={faSignOut} className="me-1" />
              Logout
            </Button>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
};

export default UserProfile;
