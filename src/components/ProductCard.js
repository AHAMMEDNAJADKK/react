import React from "react";
import { Card, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { toast } from "react-toastify";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <Card className="shadow-sm border-0 rounded-4 h-100">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.title}
        className="rounded-top-4"
        style={{ height: "250px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="fw-bold">{product.title}</Card.Title>
          <Card.Text className="text-muted mb-3">₹{product.price}</Card.Text>
        </div>
        <Button
          variant="dark"
          className="w-100"
          onClick={handleAddToCart}
        >
          Add to Cartssssss
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
