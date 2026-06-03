import { Container, Row, Col, Form, Button } from "react-bootstrap";

export default function ContactSection({
  title = "Contact Us",
  showForm = true,
}) {
  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2 className="text-center">{title}</h2>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <h4>Get in touch</h4>
          <p>Email: contact@example.com</p>
          <p>Phone: +1 234 567 890</p>
          <p>Address: 123 Main Street, City, Country</p>
        </Col>

        {showForm && (
          <Col md={6}>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Your name" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Your email" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={4} />
              </Form.Group>

              <Button variant="primary">Send Message</Button>
            </Form>
          </Col>
        )}
      </Row>
    </Container>
  );
}
