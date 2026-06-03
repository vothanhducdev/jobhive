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

const AdminOccupationPage = () => {
  const [occupations, setOccupations] = useState([]);

  useEffect(() => {
    axiosClient
      .get("admin/occupations")
      .then((res) => setOccupations(res.data));
  }, []);

  const handleDelete = (id, title) => {
    if (confirm(`Are you sure you want to delete occupation "${title}"?`)) {
      axiosClient.delete(`admin/occupations/${id}`).then(() => {
        setOccupations((prev) => prev.filter((o) => o.id !== id));
      });
    }
  };

  return (
    <>
      <h1>Jobs List</h1>

      <Link to="create" className="btn btn-success mb-3">
        <FontAwesomeIcon icon={faPlus} /> Create new
      </Link>

      <Table striped bordered>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Company</th>
            <th>Category</th>
            <th>Location</th>
            <th>Job Type</th>
            <th>Experience Level</th>
            <th>Job Option</th>
            <th>Deadline</th>
            <th style={{ width: "180px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {occupations.map((occ) => (
            <tr key={occ.id}>
              <td>{occ.id}</td>
              <td>{occ.title}</td>
              <td>{occ.company?.name || occ.company_id}</td>
              <td>{occ.category?.name || occ.category_id}</td>
              <td>{occ.location?.name || occ.location_id}</td>
              <td>{occ.job_type}</td>
              <td>{occ.experience_level}</td>
              <td>{occ.job_option}</td>
              <td>{occ.deadline}</td>
              <td>
                <Link to={`${occ.id}`} className="btn btn-info btn-sm me-1">
                  <FontAwesomeIcon icon={faEye} />
                </Link>
                <Link
                  to={`${occ.id}/edit`}
                  className="btn btn-warning btn-sm me-1"
                >
                  <FontAwesomeIcon icon={faPen} />
                </Link>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(occ.id, occ.title)}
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

export default AdminOccupationPage;
