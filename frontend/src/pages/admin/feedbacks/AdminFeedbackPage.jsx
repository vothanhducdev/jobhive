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

const AdminFeedbackPage = () => {
	const [users, setUsers] = useState([]);
	const [feedbacks, setFeedbacks] = useState([]);

	useEffect(() => {
		axiosClient.get("admin/users").then((res) => setUsers(res.data));
		axiosClient.get("admin/feedbacks").then((res) => setFeedbacks(res.data));
	}, []);

	const handleDelete = (id, name) => {
		if (confirm(`Are you sure you want to delete feedback "${name}"?`)) {
			axiosClient.delete(`admin/feedbacks/${id}`).then(() => {
				setFeedbacks((prev) => prev.filter((c) => c.id !== id));
			});
		}
	};

	return (
		<>
			<h1>Admin Feedback List</h1>

			<Link to="create" className="btn btn-success mb-3">
				<FontAwesomeIcon icon={faPlus} /> Create new
			</Link>

			<Table striped bordered>
				<thead className="table-dark">
					<tr>
						<th>ID</th>
						<th>User</th>
						<th>Rating</th>
						<th>Comment</th>
						<th style={{ width: "180px" }}>Actions</th>
					</tr>
				</thead>
				<tbody>
					{feedbacks.map((feedback) => (
						<tr key={feedback.id}>
							<td>{feedback.id}</td>
							<td>{users.find((user) => user.id === feedback.user_id).name}</td>
							<td>{feedback.rating}/5</td>
							<td>{feedback.comment}</td>
							<td>
								<Link
									to={`${feedback.id}`}
									className="btn btn-info btn-sm me-1"
								>
									<FontAwesomeIcon icon={faEye} />
								</Link>
								<Link
									to={`${feedback.id}/edit`}
									className="btn btn-warning btn-sm me-1"
								>
									<FontAwesomeIcon icon={faPen} />
								</Link>
								<Button
									variant="danger"
									onClick={() => handleDelete(feedback.id, feedback.name)}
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

export default AdminFeedbackPage;
