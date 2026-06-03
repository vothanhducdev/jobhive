import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const AdminLocationEdit = () => {
  const [location, setLocation] = useState({ name: "", region: "" });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get(`admin/locations/${id}`).then((res) => {
      setLocation(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    setLocation((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axiosClient
      .put(`admin/locations/${id}`, location)
      .then((res) => navigate("/admin/locations"));
  };

  return (
    <>
      <h1>Edit Location</h1>

      <Form className="col-md-4" onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={location.name || ""}
            onChange={handleChange}
            required
            placeholder="Location name"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Region</Form.Label>
          <Form.Select
            name="region"
            value={location.region || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Region</option>
            <option value="North">North</option>
            <option value="Central">Central</option>
            <option value="South">South</option>
          </Form.Select>
        </Form.Group>

        <Button variant="primary" type="submit">
          <FontAwesomeIcon icon={faCheck} /> Update
        </Button>
      </Form>
    </>
  );
};

export default AdminLocationEdit;
