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

const AdminUserPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axiosClient.get("admin/users").then((res) => setUsers(res.data));
  }, []);

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to delete user "${name}"?`)) {
      axiosClient.delete(`admin/users/${id}`).then(() => {
        setUsers((prev) => prev.filter((c) => c.id !== id));
      });
    }
  };

  return (
    <>
      <h1>Admin User List</h1>

      <Link to="create" className="btn btn-success mb-3">
        <FontAwesomeIcon icon={faPlus} /> Create new
      </Link>

      <Table striped bordered>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th style={{ width: "180px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <Link to={`${user.id}`} className="btn btn-info btn-sm me-1">
                  <FontAwesomeIcon icon={faEye} />
                </Link>
                <Link
                  to={`${user.id}/edit`}
                  className="btn btn-warning btn-sm me-1"
                >
                  <FontAwesomeIcon icon={faPen} />
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(user.id, user.name)}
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

export default AdminUserPage;
