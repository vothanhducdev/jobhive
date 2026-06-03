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

const AdminCompanyPage = () => {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    axiosClient.get("admin/companies").then((res) => setCompanies(res.data));
  }, []);

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to delete company "${name}"?`)) {
      axiosClient.delete(`admin/companies/${id}`).then(() => {
        setCompanies((prev) => prev.filter((c) => c.id !== id));
      });
    }
  };

  return (
    <>
      <h1>Admin Company List</h1>

      <Link to="create" className="btn btn-success mb-3">
        <FontAwesomeIcon icon={faPlus} /> Create new
      </Link>

      <Table striped bordered>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Logo URL</th>
            <th>Website</th>
            <th>Address</th>
            <th style={{ width: "180px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company.id}>
              <td>{company.id}</td>
              <td>{company.name}</td>
              <td>{company.description}</td>
              <td>{company.logo_url}</td>
              <td>{company.website}</td>
              <td>{company.address}</td>
              <td>
                <Link to={`${company.id}`} className="btn btn-info btn-sm me-1">
                  <FontAwesomeIcon icon={faEye} />
                </Link>
                <Link
                  to={`${company.id}/edit`}
                  className="btn btn-warning btn-sm me-1"
                >
                  <FontAwesomeIcon icon={faPen} />
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(company.id, company.name)}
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

export default AdminCompanyPage;
