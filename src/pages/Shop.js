import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

// Sample products
const products = [
  {
    id: 1,
    title: "Classic White Shirt",
    price: 999,
    image: "https://thehouseofrare.com/cdn/shop/files/NEUTONS-WHITE5174.jpg?v=1743587591",
  },
  {
    id: 2,
    title: "Denim Jacket",
    price: 1999,
    image: "https://thehouseofrare.com/cdn/shop/files/TYCHOLIGHTBLUE01313.webp?v=1738837475",
  },
  {
    id: 3,
    title: "Black Polo T-Shirt",
    price: 799,
    image: "https://urturms.com/cdn/shop/files/01_cb52f2bc-c5fa-4d25-a9aa-483f502c059d.jpg?v=1732873860&width=2000",
  },
  {
    id: 4,
    title: "Formal Slim Pants",
    price: 1499,
    image: "https://www.klotthe.com/cdn/shop/files/3_bbd565d3-616a-4824-81f6-369edd69dc97_1445x.jpg?v=1726218507",
  },
  {
    id: 5,
    title: "Leather Jacket",
    price: 2999,
    image: "https://imagescdn.louisphilippe.com/img/app/product/9/959586-12436269.jpg?auto=format&w=390",
  },
  {
    id: 6,
    title: "Blue Casual Shirt",
    price: 1099,
    image: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/29092266/2024/5/17/aee1712e-4f73-4850-824f-75875aaf51eb1715931194595-Aldeno-Men-Comfort-Opaque-Casual-Shirt-5641715931194111-3.jpg",
  },
];

function Shop() {
  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center fw-bold text-uppercase mb-4">Our Collection</h2>
        <p className="text-center text-muted mb-5">
          Explore our premium men’s fashion collection designed for confidence and style.
        </p>

        <Row className="gy-4">
          {products.map((product) => (
            <Col key={product.id} sm={6} md={4} lg={3}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Shop;
