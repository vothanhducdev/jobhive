import React, { useState, useEffect } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../../utils/axiosClient";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../components/AuthContext";

const JobApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cv: null,
    cover_letter: "",
  });

  useEffect(() => {
    axiosClient
      .get(`/occupations/${id}`)
      .then((response) => {
        const payload = response.data?.data || response.data;
        setJob(payload);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch job details", error);
        setError("Failed to fetch job details.");
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, cv: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const applicationData = new FormData();
    applicationData.append("occupation_id", id);
    if (user?.id) {
      applicationData.append("user_id", user.id);
    }
    applicationData.append("name", formData.name);
    applicationData.append("email", formData.email);
    if (formData.cv) {
      applicationData.append("resume", formData.cv);
    }
    applicationData.append("cover_letter", formData.cover_letter);

    axiosClient
      .post("/applications", applicationData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then(() => {
        alert("Application submitted successfully!");
        navigate("/applied-jobs");
      })
      .catch((error) => {
        console.error("Failed to submit application", error);
        alert("Failed to submit application. Please try again.");
      });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <p className="text-center text-danger">{error}</p>;
  }

  if (!job) {
    return <p className="text-center text-danger">Job not found.</p>;
  }

  return (
    <Container className="py-5" style={{ maxWidth: "720px" }}>
      <Card className="shadow-sm border-0">
        <Card.Body>
          <div className="mb-4">
            <p className="text-uppercase text-muted mb-1 small">Apply for</p>
            <h2 className="fw-bold mb-1">{job.title}</h2>
            <p className="text-muted mb-0">{job.company?.name || "Company"}</p>
          </div>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Full name</Form.Label>
              <Form.Control
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Resume/CV (PDF or Word)</Form.Label>
              <Form.Control
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Cover Letter</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                name="cover_letter"
                value={formData.cover_letter}
                onChange={handleChange}
              />
            </Form.Group>
            <div className="d-flex gap-2">
              <Button variant="success" type="submit">
                Submit Application
              </Button>
              <Button variant="outline-secondary" onClick={() => navigate(-1)}>
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default JobApplicationForm;
