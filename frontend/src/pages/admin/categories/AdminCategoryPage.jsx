import {
  faEye,
  faPen,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";
import { Link } from "react-router-dom";

const AdminCategoryPage = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axiosClient.get("admin/categories").then((res) => setCategories(res.data));
  }, []);

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to delete category "${name}"?`)) {
      axiosClient.delete(`admin/categories/${id}`).then(() => {
        setCategories((prev) => prev.filter((c) => c.id !== id));
      });
    }
  };

  return (
    <>
      <h1>Admin Category List</h1>

      <Link to="create" className="btn btn-success mb-3">
        <FontAwesomeIcon icon={faPlus} /> Create new
      </Link>

      <Table striped bordered>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th style={{ width: "180px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.id}</td>
              <td>{cat.name}</td>
              <td>{cat.description}</td>
              <td>
                <Link to={`${cat.id}`} className="btn btn-info btn-sm me-1">
                  <FontAwesomeIcon icon={faEye} />
                </Link>
                <Link
                  to={`${cat.id}/edit`}
                  className="btn btn-warning btn-sm me-1"
                >
                  <FontAwesomeIcon icon={faPen} />
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(cat.id, cat.name)}
                >
                  <FontAwesomeIcon icon={faTrash} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default AdminCategoryPage;
