import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const AdminApplicationDetails = () => {
	const [apl, setApl] = useState({});
	const [users, setUsers] = useState([]);
	const [jobs, setJobs] = useState([]);
	const [loading, setLoading] = useState(true);

	const { id } = useParams();

	useEffect(() => {
		axiosClient.get("admin/users").then((res) => setUsers(res.data));
		axiosClient.get("admin/occupations").then((res) => setJobs(res.data));
		axiosClient.get(`admin/applications/${id}`).then((res) => {
			setApl(res.data);
			setLoading(false);
		});
	}, [id]);

	return (
		<>
			<Link to="../">back</Link>

			<h1>Application Details</h1>

			<dl>
				<dt>User:</dt>

				<dd>
					{loading ? "" : users.find((user) => user.id === apl.user_id).name}
				</dd>

				<dt>Job:</dt>
				<dd>
					{loading
						? ""
						: jobs.find((job) => job.id === apl.occupation_id).title}
				</dd>

				<dt>Name:</dt>
				<dd>{apl.name}</dd>

				<dt>Email address:</dt>
				<dd>{apl.email}</dd>

				<dt>Resume file:</dt>
				<dd>{apl.resume_file_path}</dd>

				<dt>Cover letter:</dt>
				<dd>{apl.cover_letter}</dd>
			</dl>
		</>
	);
};

export default AdminApplicationDetails;
