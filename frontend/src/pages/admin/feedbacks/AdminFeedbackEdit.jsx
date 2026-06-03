import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams, Link } from "react-router-dom";

const AdminFeedbackEdit = () => {
	const { id } = useParams();
	const navigate = useNavigate();

	const [users, setUsers] = useState([]);
	const [feedback, setFeedback] = useState({});

	const handleChange = (e) => {
		setFeedback((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		axiosClient
			.put(`admin/feedbacks/${id}`, feedback)
			.then(() => navigate("/admin/feedbacks"));
	};

	useEffect(() => {
		axiosClient
			.get(`admin/feedbacks/${id}`)
			.then((res) => setFeedback(res.data));
		axiosClient.get("admin/users").then((res) => setUsers(res.data));
	}, [id]);

	return (
		<>
			<Link to="../">back</Link>

			<h1>Edit Feedback</h1>

			<Form className="col-md-3" onSubmit={handleSubmit}>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="user_id">Users</Form.Label>
					<Form.Select
						required
						name="user_id"
						id="user_id"
						value={feedback.user_id}
						onChange={handleChange}
					>
						{users.map((user) => (
							<option key={user.id} value={user.id}>
								{user.name}
							</option>
						))}
					</Form.Select>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="rating">Rating</Form.Label>
					<Form.Select
						required
						name="rating"
						id="rating"
						value={feedback.rating}
						onChange={handleChange}
					>
						{[1, 2, 3, 4, 5].map((ele) => (
							<option key={ele} value={ele}>
								{ele}
							</option>
						))}
					</Form.Select>
				</Form.Group>

				<Form.Group className="mb-3">
					<Form.Label htmlFor="comment">Comment</Form.Label>
					<Form.Control
						as="textarea"
						name="comment"
						id="comment"
						value={feedback.comment || ""}
						onChange={handleChange}
					/>
				</Form.Group>
				<Button variant="success" type="submit">
					<FontAwesomeIcon icon={faPlus} /> Edit
				</Button>
			</Form>
		</>
	);
};

export default AdminFeedbackEdit;
