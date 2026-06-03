import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminLocationCreate = () => {
  const [location, setLocation] = useState({});

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLocation((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axiosClient
      .post("admin/locations", location)
      .then((res) => navigate("/admin/locations"));
  };

  return (
    <>
      <h1>Create Location</h1>

      <Form className="col-md-3" onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" name="name" onChange={handleChange} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Region</Form.Label>
          <Form.Select name="region" onChange={handleChange}>
            <option value="">Select Region</option>
            <option value="North">North</option>
            <option value="Central">Central</option>
            <option value="South">South</option>
          </Form.Select>
        </Form.Group>
        <Button variant="success" type="submit">
          <FontAwesomeIcon icon={faPlus} /> Create
        </Button>
      </Form>
    </>
  );
};

export default AdminLocationCreate;
