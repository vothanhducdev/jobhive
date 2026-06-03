import axiosClient from "@/utils/axiosClient";
import { useState, useEffect } from "react";
import { Container, Button, Modal, Form } from "react-bootstrap";
import { useAuth } from "@/components/AuthContext";
import { Link } from "react-router-dom";
import LoadingSpinner from "./LoadingSpinner";

const Feedbacks = () => {
  const { user, token } = useAuth();
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState({ rating: "5", comment: "" });
  const [visibleFeedbackModal, setVisibleFeedbackModal] = useState(false);
  const [showAuthorModal, setShowAuthorModal] = useState(false);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosClient.get("/feedbacks");
        setFeedbacks(response.data);
      } catch (err) {
        console.error("Error fetching feedbacks:", err);
        if (err.response) {
          console.error("Error response data:", err.response.data);
          console.error("Error response status:", err.response.status);
          setError(
            `Failed to fetch feedbacks: ${err.response.status} - ${
              err.response.statusText || JSON.stringify(err.response.data)
            }`
          );
        } else if (err.request) {
          console.error("Error request:", err.request);
          setError(
            "Failed to fetch feedbacks: No response from server. Please ensure backend is running."
          );
        } else {
          console.error("Error message:", err.message);
          setError(`Failed to fetch feedbacks: ${err.message}`);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchFeedbacks();
  }, []);

  const handleChange = (e) => {
    setFeedback((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      await axiosClient.post("/feedbacks", feedback, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // Refresh feedbacks after submission
      const response = await axiosClient.get("/feedbacks");
      setFeedbacks(response.data);
      setFeedback({ rating: "5", comment: "" });
      setVisibleFeedbackModal(false);
    } catch (err) {
      console.error("Error submitting feedback:", err);
      if (err.response) {
        console.error("Error response data:", err.response.data);
        console.error("Error response status:", err.response.status);
        alert(
          `Failed to submit feedback: ${err.response.status} - ${
            err.response.data.message || JSON.stringify(err.response.data)
          }`
        );
      } else if (err.request) {
        console.error("Error request:", err.request);
        alert(
          "Failed to submit feedback: No response from server. Please ensure backend is running."
        );
      } else {
        console.error("Error message:", err.message);
        alert(`Failed to submit feedback: ${err.message}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-danger">{error}</p>;
  }

  return (
    <>
      <section className=" pb-5 bg-light-gray">
        <Container className="bg-white p-4 rounded-4 shadow-sm position-relative">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="text-success fw-bold m-0">User Feedbacks</h2>
            <Button
              variant="outline-success"
              size="lg"
              onClick={() => {
                if (!user) {
                  setShowAuthorModal(true);
                  return;
                }
                setVisibleFeedbackModal(true);
              }}
            >
              Write feedback
            </Button>
          </div>

          <hr />
          {feedbacks.map((feedback) => (
            <div
              key={feedback.id}
              className="mb-4"
              style={{ textAlign: "left" }}
            >
              <h5 className="fw-semibold">
                {feedback.user ? feedback.user.name : "Unknown User"}
              </h5>
              <p className="mb-1">Rating: {"⭐".repeat(feedback.rating)}</p>
              <p>{feedback.comment}</p>
              <hr />
            </div>
          ))}
        </Container>
      </section>

      {/* handle write feedback modal */}
      <Modal
        show={visibleFeedbackModal}
        onHide={() => setVisibleFeedbackModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Write Feedback</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="formRating">
              <Form.Label>Rating</Form.Label>
              <Form.Select
                name="rating"
                value={feedback.rating}
                onChange={(e) => handleChange(e)}
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3" controlId="formComment">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="comment"
                value={feedback.comment}
                onChange={(e) => handleChange(e)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setVisibleFeedbackModal(false)}
          >
            Cancel
          </Button>
          <Button variant="success" onClick={handleSubmit}>
            Send
          </Button>
        </Modal.Footer>
      </Modal>
      {/* handle Author to write Feedback Modal */}
      <Modal show={showAuthorModal} onHide={() => setShowAuthorModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Please Log In </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Please log in to write feedback.</p>
          <Link
            variant="primary"
            to="/login"
            className="btn btn-success btn-sm"
          >
            back to login
          </Link>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAuthorModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Feedbacks;
