import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Facebook, Instagram, Twitter } from "lucide-react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-dark text-light py-5 mt-5"
      style={{ borderTop: "2px solid #444" }}
    >
      <Container>
        <Row className="gy-4">
          {/* Brand Info */}
          <Col md={4} sm={12}>
            <h3 className="fw-bold text-uppercase">Nee Men</h3>
            <p className="text-muted">
              Redefining men’s fashion with timeless elegance and bold style.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} sm={12}>
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-light text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="/shop" className="text-light text-decoration-none">
                  Shop
                </a>
              </li>
              <li>
                <a href="/about" className="text-light text-decoration-none">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="text-light text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </Col>

          {/* Social Media */}
          <Col md={4} sm={12}>
            <h5 className="fw-semibold mb-3">Follow Us</h5>
            <div className="d-flex gap-3">
              <a
                href="#"
                className="text-light"
                aria-label="Facebook"
                style={{ fontSize: "1.5rem" }}
              >
                <Facebook />
              </a>
              <a
                href="#"
                className="text-light"
                aria-label="Instagram"
                style={{ fontSize: "1.5rem" }}
              >
                <Instagram />
              </a>
              <a
                href="#"
                className="text-light"
                aria-label="Twitter"
                style={{ fontSize: "1.5rem" }}
              >
                <Twitter />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="my-4 border-secondary" />

        <div className="text-center text-muted">
          © {year} <strong>Nee Men</strong>. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
