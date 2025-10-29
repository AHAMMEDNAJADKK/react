import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";
import { Button, Table } from "react-bootstrap";

function Cart() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0)
    return (
      <div className="container py-5 text-center">
        <h2>Your Cart is Empty</h2>
      </div>
    );

  return (
    <div className="container py-5">
      <h2 className="mb-4">Your Cart</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>₹{item.price}</td>
              <td>{item.quantity}</td>
              <td>₹{item.price * item.quantity}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </Button>
              </td>
            </tr>
          ))}
          <tr>
            <td colSpan="4" className="text-end fw-bold">
              Total Price:
            </td>
            <td colSpan="2" className="fw-bold">
              ₹{totalPrice}
            </td>
          </tr>
        </tbody>
      </Table>
      <Button variant="secondary" onClick={() => dispatch(clearCart())}>
        Clear Cart
      </Button>
    </div>
  );
}

export default Cart;
