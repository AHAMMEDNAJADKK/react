import React from "react";
import { Container, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

function Home() {
  const navigate = useNavigate();
  const products = useSelector((state) => state.products.products);

  // Get top 4 featured products
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <div
        className="hero-section text-white d-flex align-items-center"
        style={{
          height: "90vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
          }}
        ></div>

        {/* Hero Content */}
        <Container className="position-relative text-center">
          <h1 className="display-3 fw-bold">Redefine Men’s Fashion</h1>
          <p className="lead mb-4">
            Discover timeless elegance and street-smart styles — only at{" "}
            <strong>Nee Men</strong>.
          </p>
          <Button
            variant="light"
            size="lg"
            onClick={() => navigate("/shop")}
            className="fw-semibold"
          >
            Shop Now
          </Button>
        </Container>
      </div>

      {/* Featured Products Section */}
      <Container className="py-5 text-center">
        <h2 className="fw-bold mb-4">Featured Collection</h2>
        <Row>
          {featured.map((product) => (
            <Col md={3} sm={6} xs={12} key={product.id}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
        <Button
          variant="dark"
          size="lg"
          onClick={() => navigate("/shop")}
          className="mt-4"
        >
          View All Products
        </Button>
      </Container>
    </div>
  );
}

export default Home;
