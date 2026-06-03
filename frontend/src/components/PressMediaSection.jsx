import { Container, Row, Col, Card, Image, Badge } from "react-bootstrap";

const pressItems = [
  {
    name: "VNExpress",
    quote:
      "JobHIve connects thousands of candidates with top employers every month.",
    logo: "/src/assets/img/press-vnexpress.png",
  },
  {
    name: "Tuoi Tre News",
    quote:
      "A modern recruitment platform that makes hiring faster and more transparent.",
    logo: "/src/assets/img/press-tuoitre.png",
  },
  {
    name: "CafeF",
    quote:
      "JobHive is among the most trusted job platforms for young professionals.",
    logo: "/src/assets/img/press-cafef.png",
  },
];

const PressMediaSection = () => {
  return (
    <section
      style={{
        background:
          "linear-gradient(135deg, rgba(13,110,253,0.06), rgba(32,201,151,0.05))",
        padding: "60px 0",
      }}
    >
      <Container>
        {/* Title */}
        <Row className="mb-4">
          <Col className="text-center">
            <Badge bg="primary" className="mb-3 px-3 py-2">
              Press & Media
            </Badge>
            <h2 className="mb-2">Trusted by Leading Media</h2>
            <p className="text-muted mb-0">
              JobHive has been featured and mentioned by well-known news and
              business outlets.
            </p>
          </Col>
        </Row>

        {/* Cards */}
        <Row className="g-4 mb-4">
          {pressItems.map((item, index) => (
            <Col md={4} key={index}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        backgroundColor: "#f5f5f5",
                      }}
                    >
                      <Image
                        src={item.logo}
                        alt={item.name}
                        style={{ maxWidth: "70%", maxHeight: "70%" }}
                        roundedCircle
                      />
                    </div>
                    <div>
                      <Card.Title className="mb-0">{item.name}</Card.Title>
                      <small className="text-muted">Featured article</small>
                    </div>
                  </div>

                  <Card.Text className="text-muted" style={{ fontSize: 14 }}>
                    “{item.quote}”
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Logo strip */}
        <Row className="mt-2">
          <Col className="text-center">
            <p className="text-muted mb-2" style={{ fontSize: 13 }}>
              Also mentioned by
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-4">
              <Image
                src="/src/assets/img/logo-forbes.png"
                alt="Forbes"
                style={{ height: 26, objectFit: "contain" }}
              />
              <Image
                src="/src/assets/img/logo-techcrunch.png"
                alt="TechCrunch"
                style={{ height: 26, objectFit: "contain" }}
              />
              <Image
                src="/src/assets/img/logo-bloomberg.png"
                alt="Bloomberg"
                style={{ height: 26, objectFit: "contain" }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default PressMediaSection;
