import React from "react";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react"; // simple cart icon

function AppNavbar() {
  const location = useLocation();
  const cartCount = useSelector((state) =>
    state.cart.cartItems.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-uppercase">
          Nee Men
        </Navbar.Brand>

        {/* Toggle for mobile */}
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link
              as={Link}
              to="/"
              className={location.pathname === "/" ? "active fw-semibold" : ""}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/shop"
              className={location.pathname === "/shop" ? "active fw-semibold" : ""}
            >
              Shop
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about"
              className={location.pathname === "/about" ? "active fw-semibold" : ""}
            >
              About
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              className={location.pathname === "/contact" ? "active fw-semibold" : ""}
            >
              Contact
            </Nav.Link>

            {/* Cart Icon */}
            <Nav.Link
              as={Link}
              to="/cart"
              className={location.pathname === "/cart" ? "active fw-semibold" : ""}
            >
              <div className="d-flex align-items-center">
                <ShoppingCart size={20} className="me-1" />
                <Badge bg="light" text="dark">
                  {cartCount}
                </Badge>
              </div>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;

