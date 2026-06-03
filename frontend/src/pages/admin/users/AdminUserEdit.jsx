import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams, Link } from "react-router-dom";

const AdminFeedbackEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({});

  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axiosClient
      .put(`admin/users/${id}`, user)
      .then(() => navigate("/admin/users"));
  };

  useEffect(() => {
    axiosClient.get(`admin/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  return (
    <>
      <Link to="../">back</Link>

      <h1>Edit User</h1>

      <Form className="col-md-3" onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label htmlFor="user_id"></Form.Label>
          <Form.Control
            required
            type="text"
            name="name"
            id="name"
            value={user.name || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="email">Email</Form.Label>
          <Form.Control
            required
            type="email"
            name="email"
            id="email"
            value={user.email || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Role</Form.Label>
          <Form.Select
            name="role"
            value={user.role || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select role</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </Form.Select>
        </Form.Group>
        <Button variant="success" type="submit">
          <FontAwesomeIcon icon={faPlus} /> Edit
        </Button>
      </Form>
    </>
  );
};

export default AdminFeedbackEdit;
