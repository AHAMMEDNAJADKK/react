import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

function About() {
  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="align-items-center gy-5">
        
          {/* Right Side - Text */}
          <Col md={6}>
            <h2 className="fw-bold mb-4 text-uppercase">About Nee Men</h2>
            <p className="text-muted fs-5">
              At <strong>Nee Men</strong>, we believe that fashion is not just
              about clothes — it’s about confidence, attitude, and individuality.
              We are dedicated to redefining men’s fashion with timeless
              elegance, modern style, and bold character.
            </p>

            <p className="text-muted">
              From premium quality fabrics to trendsetting designs, our mission
              is to bring comfort and style together — empowering men to express
              who they truly are.
            </p>

            <Button variant="dark" size="lg" className="mt-3">
              Explore Our Collection
            </Button>
          </Col>
        </Row>

        <hr className="my-5" />

        {/* Mission Section */}
        <Row className="text-center">
          <Col md={4}>
            <h4 className="fw-bold mb-3">👕 Premium Quality</h4>
            <p className="text-muted">
              Every product is crafted with attention to detail and quality
              you can feel.
            </p>
          </Col>

          <Col md={4}>
            <h4 className="fw-bold mb-3">🔥 Modern Style</h4>
            <p className="text-muted">
              We bring together tradition and trend to create a look that’s
              uniquely yours.
            </p>
          </Col>

          <Col md={4}>
            <h4 className="fw-bold mb-3">💪 Confidence First</h4>
            <p className="text-muted">
              Our designs help you stand tall — because true style starts
              from within.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
