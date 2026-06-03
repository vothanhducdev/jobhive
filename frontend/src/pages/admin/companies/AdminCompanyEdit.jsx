import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const AdminCompanyEdit = () => {
  const [company, setCompany] = useState({ name: "", description: "", logo_url: "", website: "", address: "" });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get(`admin/companies/${id}`).then((res) => {
      setCompany(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCompany((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axiosClient
      .put(`admin/companies/${id}`, company)
      .then((res) => navigate("/admin/companies"));
  };

  return (
    <>
      <h1>Edit Company</h1>

      <Form className="col-md-4" onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={company.name || ""}
            onChange={handleChange}
            required
            placeholder="Company name"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            type="text"
            name="description"
            value={company.description || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Logo URL</Form.Label>
          <Form.Control
            type="text"
            name="logo_url"
            value={company.logo_url || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Website</Form.Label>
          <Form.Control
            type="text"
            name="website"
            value={company.website || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Address</Form.Label>
          <Form.Control
            type="text"
            name="address"
            value={company.address || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          <FontAwesomeIcon icon={faCheck} /> Update
        </Button>
      </Form>
    </>
  );
};

export default AdminCompanyEdit;
