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

const AdminApplicationPage = () => {
  const [users, setUsers] = useState([]);
  const [apls, setApls] = useState([]); // apl = application
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axiosClient.get("admin/users").then((res) => setUsers(res.data));
    axiosClient.get("admin/occupations").then((res) => setJobs(res.data));
    axiosClient.get("admin/applications").then((res) => setApls(res.data));
  }, []);

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to delete application "${name}"?`)) {
      axiosClient.delete(`admin/applications/${id}`).then(() => {
        setApls((prev) => prev.filter((c) => c.id !== id));
      });
    }
  };

  return (
    <>
      <h1>Admin Application List</h1>

      <Link to="create" className="btn btn-success mb-3">
        <FontAwesomeIcon icon={faPlus} /> Create new
      </Link>

      <Table striped bordered>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Job</th>
            <th>Name</th>
            <th>Email</th>
            <th>Resume file</th>
            <th>Cover letter</th>
            <th style={{ width: "180px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {apls.map((apl) => (
            <tr key={apl.id}>
              <td>{apl.id}</td>
              <td>{users.find((user) => user.id === apl.user_id).name}</td>
              <td>{jobs.find((job) => job.id === apl.occupation_id).title}</td>
              <td>{apl.name}</td>
              <td>{apl.email}</td>
              <td>
                <a href={apl.resume_file_path} download={apl.resume_file_path}>
                  {apl.resume_file_path}
                </a>
              </td>
              <td>{apl.cover_letter}</td>
              <td>
                <Link to={`${apl.id}`} className="btn btn-info btn-sm me-1">
                  <FontAwesomeIcon icon={faEye} />
                </Link>
                <Link
                  to={`${apl.id}/edit`}
                  className="btn btn-warning btn-sm me-1"
                >
                  <FontAwesomeIcon icon={faPen} />
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(apl.id, apl.name)}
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

export default AdminApplicationPage;
