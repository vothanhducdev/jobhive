import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const AdminCategoryEdit = () => {
  const [category, setCategory] = useState({ name: "", description: "" });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get(`admin/categories/${id}`).then((res) => {
      setCategory(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategory((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axiosClient
      .put(`admin/categories/${id}`, category)
      .then((res) => navigate("/admin/categories"));
  };

  return (
    <>
      <h1>Edit Category</h1>

      <Form className="col-md-4" onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={category.name || ""}
            onChange={handleChange}
            required
            placeholder="Category name"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            type="text"
            name="description"
            value={category.description || ""}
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

export default AdminCategoryEdit;

