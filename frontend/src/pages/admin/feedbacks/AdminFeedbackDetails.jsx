import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const AdminFeedbackDetails = () => {
	const [feedback, setFeedback] = useState({});
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);

	const { id } = useParams();

	useEffect(() => {
		axiosClient.get("admin/users").then((res) => setUsers(res.data));
		axiosClient.get(`admin/feedbacks/${id}`).then((res) => {
			setFeedback(res.data);
			setLoading(false);
		});
	}, [id]);

	return (
		<>
			<Link to="../">back</Link>

			<h1>Feedback Details</h1>

			<dl>
				<dt>User:</dt>
				<dd>
					{loading
						? ""
						: users.find((user) => user.id === feedback.user_id).name}
				</dd>

				<dt>Rating:</dt>
				<dd>{feedback.rating}/5</dd>

				<dt>Comment:</dt>
				<dd>{feedback.comment}</dd>
			</dl>
		</>
	);
};

export default AdminFeedbackDetails;
