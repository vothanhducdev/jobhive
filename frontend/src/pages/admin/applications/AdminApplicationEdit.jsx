import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams, Link } from "react-router-dom";

const AdminApplicationEdit = () => {
	const { id } = useParams();
	const navigate = useNavigate();

	const [users, setUsers] = useState([]);
	const [jobs, setJobs] = useState([]); // occu = occupation
	const [apl, setApl] = useState({ user_id: 0 }); // apl = application

	const handleChange = (e) => {
		setApl((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		axiosClient
			.put(`admin/applications/${id}`, apl)
			.then(() => navigate("/admin/applications"));
	};

	useEffect(() => {
		axiosClient.get(`admin/applications/${id}`).then((res) => setApl(res.data));
		axiosClient.get("admin/users").then((res) => setUsers(res.data));
		axiosClient.get("admin/occupations").then((res) => setJobs(res.data));
	}, [id]);

	return (
		<>
			<Link to="../">back</Link>

			<h1>Edit Application</h1>

			<Form className="col-md-3" onSubmit={handleSubmit}>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="user_id">Users</Form.Label>
					<Form.Select
						required
						name="user_id"
						id="user_id"
						value={apl.user_id}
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
					<Form.Label htmlFor="occupation_id">Jobs</Form.Label>
					<Form.Select
						required
						name="occupation_id"
						id="occupation_id"
						value={apl.occupation_id}
						onChange={handleChange}
					>
						{jobs.map((job) => (
							<option key={job.id} value={job.id}>
								{job.title}
							</option>
						))}
					</Form.Select>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="name">Name</Form.Label>
					<Form.Control
						required
						type="text"
						name="name"
						id="name"
						value={apl.name || ""}
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="email">Email</Form.Label>
					<Form.Control
						required
						type="email"
						name="email"
						id="email"
						value={apl.email || ""}
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="resume_file_path">Resume File path</Form.Label>
					<Form.Control
						type="file"
						name="resume_file_path"
						id="resume_file_path"
						accept=".docx, .doc, .pdf"
						onChange={handleChange}
					/>
				</Form.Group>
				<a href={apl.resume_file_path}>{apl.resume_file_path}</a>
				<Form.Group className="mb-3">
					<Form.Label htmlFor="cover_letter">Cover letter</Form.Label>
					<Form.Control
						type="text"
						name="cover_letter"
						id="cover_letter"
						value={apl.cover_letter || ""}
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

export default AdminApplicationEdit;
