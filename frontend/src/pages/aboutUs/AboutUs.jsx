import { Container, Row, Col, Card, Badge } from "react-bootstrap";

// Green-focused accent palette for the page
const accents = ["#16a34a", "#22c55e", "#15803d", "#0ea5e9"];

const pillars = [
  {
    title: "Mission",
    body: "Empower people to discover work they love and help teams hire faster with clarity and confidence.",
  },
  {
    title: "Vision",
    body: "A world where every career move feels intentional, and every company builds teams without friction.",
  },
  {
    title: "Promise",
    body: "Human, transparent, and thoughtfully designed experiences across every step of the hiring journey.",
  },
];

const highlights = [
  {
    title: "For Job Seekers",
    body: "Curated matches, instant alerts, and story-first profiles that let you stand out beyond keywords.",
  },
  {
    title: "For Employers",
    body: "Smart screening, collaborative hiring tools, and a pipeline view that keeps everyone aligned.",
  },
];

const timeline = [
  {
    label: "Search",
    detail:
      "Deep filters and live insights surface roles that fit your pace and values.",
  },
  {
    label: "Connect",
    detail: "Chat, schedule, and share context without leaving the platform.",
  },
  {
    label: "Decide",
    detail:
      "Structured feedback loops so teams and candidates move quickly with confidence.",
  },
];

const AboutUs = () => {
  return (
    <div
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #ecfdf3 0, #f0fdf4 35%, #ffffff 70%)",
      }}
    >
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "72px 0 40px",
        }}
      >
        <Container>
          <Row className="align-items-center g-4">
            <Col md={6}>
              <Badge
                bg="success"
                className="mb-3"
                style={{ background: "#16a34a", padding: "8px 14px" }}
              >
                We are JobHive
              </Badge>
              <h1
                style={{
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                }}
              >
                A hiring experience that feels human, fast, and inspiring.
              </h1>
              <p className="mt-3 text-muted" style={{ fontSize: "1.05rem" }}>
                We bring candidates and companies together through clear design,
                transparent data, and a focus on fit. The right role changes
                lives; the right hire transforms teams.
              </p>
              <div className="d-flex gap-3 mt-4 flex-wrap justify-content-center">
                {["Curation first", "No guesswork", "People over keywords"].map(
                  (chip, idx) => (
                    <span
                      key={chip}
                      style={{
                        background: "#fff",
                        borderRadius: "999px",
                        padding: "10px 16px",
                        boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
                        border: "1px solid #d1fae5",
                        fontWeight: 600,
                        color: accents[idx % accents.length],
                      }}
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </Col>
            <Col md={6} className="text-center">
              <div
                style={{
                  background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                  padding: "18px",
                  borderRadius: "20px",
                  boxShadow: "0 20px 60px rgba(14,165,233,0.25)",
                  transform: "rotate(-1deg)",
                  display: "inline-block",
                }}
              >
                <img
                  src="/src/assets/img/team-building.jpg"
                  alt="Team at JobHive"
                  style={{
                    maxWidth: "100%",
                    borderRadius: "14px",
                    display: "block",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                  }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="g-4">
            {pillars.map((item, idx) => (
              <Col md={4} key={item.title}>
                <Card
                  style={{
                    height: "100%",
                    border: "1px solid #e5e7eb",
                    borderRadius: "16px",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.06)",
                  }}
                >
                  <Card.Body>
                    <Card.Title style={{ fontWeight: 700 }}>
                      {item.title}
                    </Card.Title>
                    <Card.Text
                      className="text-muted"
                      style={{ lineHeight: 1.6 }}
                    >
                      {item.body}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5" style={{ background: "#052e16" }}>
        <Container>
          <Row className="align-items-center g-4">
            <Col md={6} className="text-white">
              <h2 style={{ fontWeight: 800, letterSpacing: "-0.01em" }}>
                The journey with JobHive
              </h2>
              <p className="text-light" style={{ opacity: 0.85 }}>
                From discovery to decision, we keep candidates and teams in sync
                with crisp communication and actionable signals.
              </p>
              <div className="mt-4">
                {timeline.map((step, idx) => (
                  <div
                    key={step.label}
                    className="mb-3"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "44px 1fr",
                      alignItems: "center",
                      columnGap: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "10px",
                        background: "rgba(255,255,255,0.08)",
                        color: "#fff",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 700,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <h5 className="mb-1" style={{ color: "#e2e8f0" }}>
                        {step.label}
                      </h5>
                      <p className="mb-0 text-light" style={{ opacity: 0.8 }}>
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
            <Col md={6}>
              <Card
                style={{
                  borderRadius: "18px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 24px 70px rgba(0,0,0,0.35)",
                }}
              >
                <Card.Body>
                  <Row className="g-3">
                    {highlights.map((item, idx) => (
                      <Col xs={12} key={item.title}>
                        <div
                          style={{
                            borderRadius: "14px",
                            border: "1px solid #e2e8f0",
                            padding: "16px",
                            background:
                              "linear-gradient(135deg, #f0fdf4, #ffffff)",
                          }}
                        >
                          <h5 style={{ fontWeight: 700, color: "#0f172a" }}>
                            {item.title}
                          </h5>
                          <p
                            className="mb-0 text-muted"
                            style={{ lineHeight: 1.6 }}
                          >
                            {item.body}
                          </p>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="g-4">
            {[
              { label: "Roles matched", value: "120K+" },
              { label: "Hiring teams", value: "6,500+" },
              { label: "Avg. time to offer", value: "9 days" },
            ].map((stat, idx) => (
              <Col md={4} key={stat.label}>
                <Card
                  className="text-center"
                  style={{
                    borderRadius: "14px",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 14px 32px rgba(0,0,0,0.06)",
                  }}
                >
                  <Card.Body>
                    <div
                      style={{
                        fontSize: "2rem",
                        fontWeight: 800,
                        color: accents[idx % accents.length],
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-muted">{stat.label}</div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container className="text-center">
          <Card
            style={{
              borderRadius: "18px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
              padding: "28px",
            }}
          >
            <h2 style={{ fontWeight: 800, letterSpacing: "-0.01em" }}>
              Ready to find the right match?
            </h2>
            <p
              className="text-muted"
              style={{ maxWidth: 640, margin: "12px auto 0", lineHeight: 1.6 }}
            >
              Explore roles tailored to you or invite your team to hire
              together. Let JobHive handle the momentum while you focus on the
              conversation.
            </p>
          </Card>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;
