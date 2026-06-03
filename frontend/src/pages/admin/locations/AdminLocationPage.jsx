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

const AdminLocationPage = () => {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    axiosClient.get("admin/locations").then((res) => setLocations(res.data));
  }, []);

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to delete location "${name}"?`)) {
      axiosClient.delete(`admin/locations/${id}`).then(() => {
        setLocations((prev) => prev.filter((l) => l.id !== id));
      });
    }
  };

  return (
    <>
      <h1>Admin Location List</h1>

      <Link to="create" className="btn btn-success mb-3">
        <FontAwesomeIcon icon={faPlus} /> Create new
      </Link>

      <Table striped bordered>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Region</th>
            <th style={{ width: "180px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {locations.map((loc) => (
            <tr key={loc.id}>
              <td>{loc.id}</td>
              <td>{loc.name}</td>
              <td>{loc.region}</td>
              <td>
                <Link to={`${loc.id}`} className="btn btn-info btn-sm me-1">
                  <FontAwesomeIcon icon={faEye} />
                </Link>
                <Link
                  to={`${loc.id}/edit`}
                  className="btn btn-warning btn-sm me-1"
                >
                  <FontAwesomeIcon icon={faPen} />
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(loc.id, loc.name)}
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

export default AdminLocationPage;
