import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const AdminOccupationEdit = () => {
  const [occupation, setOccupation] = useState({});
  const [companies, setCompanies] = useState([]);
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get(`admin/occupations/${id}`).then((res) => {
      setOccupation(res.data);
    });
    axiosClient.get("admin/companies").then((res) => setCompanies(res.data));
    axiosClient.get("admin/categories").then((res) => setCategories(res.data));
    axiosClient.get("admin/locations").then((res) => setLocations(res.data));
  }, [id]);

  const handleChange = (e) => {
    setOccupation((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axiosClient
      .put(`admin/occupations/${id}`, occupation)
      .then((res) => navigate("/admin/jobs"));
  };

  return (
    <>
      <h1>Edit Occupation</h1>

      <Form className="col-md-6" onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Company</Form.Label>
          <Form.Select
            name="company_id"
            value={occupation.company_id || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Company</option>
            {companies.map((company) => (
              <option key={company.id} value={company.id}>
                {company.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Select
            name="category_id"
            value={occupation.category_id || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Location</Form.Label>
          <Form.Select
            name="location_id"
            value={occupation.location_id || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Location</option>
            {locations.map((location) => (
              <option key={location.id} value={location.id}>
                {location.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={occupation.title || ""}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="description"
            value={occupation.description || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Skills</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="skills"
            value={occupation.skills || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Salary</Form.Label>
          <Form.Control
            type="text"
            name="salary"
            value={occupation.salary || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Perks</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="perks"
            value={occupation.perks || ""}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Experience Level</Form.Label>
          <Form.Select
            name="experience_level"
            value={occupation.experience_level || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Experience Level</option>
            <option value="Entry">Entry</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Job Type</Form.Label>
          <Form.Select
            name="job_type"
            value={occupation.job_type || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Job Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Job Option</Form.Label>
          <Form.Select
            name="job_option"
            value={occupation.job_option || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Job Option</option>
            <option value="Onsite">Onsite</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Deadline</Form.Label>
          <Form.Control
            type="date"
            name="deadline"
            value={occupation.deadline || ""}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          <FontAwesomeIcon icon={faCheck} /> Update
        </Button>
      </Form>
    </>
  );
};

export default AdminOccupationEdit;
