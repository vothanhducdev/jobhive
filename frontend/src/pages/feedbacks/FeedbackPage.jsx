import { useEffect, useState } from "react";
import axiosClient from "@/utils/axiosClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as faStarBold } from "@fortawesome/free-solid-svg-icons";
import { faStar } from "@fortawesome/free-regular-svg-icons";

const FeedbackPage = () => {
	const [feedbacks, setFeedbacks] = useState([]);

	useEffect(() => {
		axiosClient
			.get("feedbacks")
			.then((res) => setFeedbacks(res.data.data || res.data));
	}, []);

	return (
		<>
			<h2>Feedbacks</h2>

			<ul>
				{feedbacks.map((feedback) => (
					<li key={feedback.id}>
						<strong className="me-3">{feedback.user.name}</strong>
						{[...Array(5)].map((_, i) => (
							<FontAwesomeIcon
								icon={i + 1 <= feedback.rating ? faStarBold : faStar}
								style={{
									color: i + 1 <= feedback.rating ? "gold" : "black",
								}}
								key={i}
							/>
						))}
						<p className="ms-4">{feedback?.comment}</p>
					</li>
				))}
			</ul>
		</>
	);
};

export default FeedbackPage;
