import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminApplicationCreate = () => {
	const navigate = useNavigate();

	const [users, setUsers] = useState([]);
	const [apl, setApl] = useState({}); // apl = application
	const [jobs, setJobs] = useState([]);

	const handleChange = (e) => {
		setApl((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		axiosClient
			.post("admin/applications", apl)
			.then(() => navigate("/admin/applied-jobs"));
	};

	useEffect(() => {
		axiosClient.get("admin/users").then((res) => setUsers(res.data));
		axiosClient.get("admin/occupations").then((res) => setJobs(res.data));
	}, []);

	return (
		<>
			<h1>Create Application</h1>

			<Form className="col-md-3" onSubmit={handleSubmit}>
				<Form.Group className="mb-3">
					<Form.Label>Users</Form.Label>
					<Form.Select required name="user_id" onChange={handleChange}>
						<option>Select a User</option>
						{users.map((user) => (
							<option value={user.id}>{user.name}</option>
						))}
					</Form.Select>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label>Jobs</Form.Label>
					<Form.Select required name="occupation_id" onChange={handleChange}>
						<option>Select a Job</option>
						{jobs.map((job) => (
							<option value={job.id}>{job.title}</option>
						))}
					</Form.Select>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label>Name</Form.Label>
					<Form.Control
						required
						type="text"
						name="name"
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label>Email</Form.Label>
					<Form.Control
						required
						type="email"
						name="email"
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label>Resume File path</Form.Label>
					<Form.Control
						type="file"
						name="resume_file_path"
						accept=".docx, .doc, .pdf"
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label>Cover letter</Form.Label>
					<Form.Control type="text" name="name" onChange={handleChange} />
				</Form.Group>
				<Button variant="success" type="submit">
					<FontAwesomeIcon icon={faPlus} /> Create
				</Button>
			</Form>
		</>
	);
};

export default AdminApplicationCreate;
