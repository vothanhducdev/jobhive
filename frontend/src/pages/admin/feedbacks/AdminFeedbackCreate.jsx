import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

const AdminFeedbackCreate = () => {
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
			.post("admin/feedbacks", feedback)
			.then(() => navigate("/admin/feedbacks"));
	};

	useEffect(() => {
		axiosClient.get("admin/users").then((res) => setUsers(res.data));
	}, []);

	return (
		<>
			<Link to="../">back</Link>
			<h1>Create Feedback</h1>

			<Form className="col-md-3" onSubmit={handleSubmit}>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="user_id">Users</Form.Label>
					<Form.Select
						required
						name="user_id"
						id="user_id"
						onChange={handleChange}
					>
						<option value="">Select User</option>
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
						onChange={handleChange}
					>
						<option>Select Rating</option>
						<option key="1" value="1">
							1
						</option>
						<option key="2" value="2">
							2
						</option>
						<option key="3" value="3">
							3
						</option>
						<option key="4" value="4">
							4
						</option>
						<option key="5" value="5">
							5
						</option>
					</Form.Select>
				</Form.Group>

				<Form.Group className="mb-3">
					<Form.Label htmlFor="comment">Comment</Form.Label>
					<Form.Control
						as="textarea"
						name="comment"
						id="comment"
						onChange={handleChange}
					/>
				</Form.Group>
				<Button variant="success" type="submit">
					<FontAwesomeIcon icon={faPlus} /> Create
				</Button>
			</Form>
		</>
	);
};

export default AdminFeedbackCreate;
