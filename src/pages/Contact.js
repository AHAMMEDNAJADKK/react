import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import { toast } from "react-toastify";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill all fields!");
      return;
    }

    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold text-uppercase">Contact Us</h2>
            <p className="text-muted">
              Have questions or need assistance? We’d love to hear from you.
            </p>
          </Col>
        </Row>

        <Row className="gy-4">
          {/* Left Side – Contact Info */}
          <Col md={5}>
            <Card className="shadow-sm border-0 p-4 h-100">
              <h4 className="fw-semibold mb-4">Get in Touch</h4>
              <p className="text-muted mb-3">
                We're here to help with anything you need — sizing, orders,
                or styling advice.
              </p>

              <div className="d-flex align-items-center mb-3">
                <Mail className="me-2 text-dark" /> info@neemen.com
              </div>
              <div className="d-flex align-items-center mb-3">
                <Phone className="me-2 text-dark" /> +91 98765 43210
              </div>
              <div className="d-flex align-items-center mb-3">
                <MapPin className="me-2 text-dark" /> Kochi, Kerala – India
              </div>

              <div className="mt-4">
                <h5 className="fw-bold mb-3">Follow Us</h5>
                <div className="d-flex gap-3">
                  <a href="#" className="text-dark fs-4"><Instagram /></a>
                  <a href="#" className="text-dark fs-4"><Facebook /></a>
                  <a href="#" className="text-dark fs-4"><Twitter /></a>
                </div>
              </div>
            </Card>
          </Col>

          {/* Right Side – Form */}
          <Col md={7}>
            <Card className="shadow-sm border-0 p-4">
              <h4 className="fw-semibold mb-4">Send Us a Message</h4>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Your Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Write your message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Button variant="dark" type="submit" className="px-4 py-2">
                  Send Message
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
