import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: 1,
      name: "Classic White Shirt",
      price: 1299,
      image:
        "https://thehouseofrare.com/cdn/shop/files/NEUTONS-WHITE5174.jpg?v=1743587591",
      category: "Shirts",
    },
    {
      id: 2,
      name: "Slim Fit Jeans",
      price: 1999,
      image:
        "https://www.klotthe.com/cdn/shop/files/3_bbd565d3-616a-4824-81f6-369edd69dc97_1445x.jpg?v=1726218507",
      category: "Jeans",
    },
    {
      id: 3,
      name: "Black Leather Jacket",
      price: 3499,
      image:
        "https://imagescdn.louisphilippe.com/img/app/product/9/959586-12436269.jpg?auto=format&w=390",
      category: "Jackets",
    },
    {
      id: 4,
      name: "Casual Sneakers",
      price: 2499,
      image:
        "https://www.apetogentleman.com/wp-content/uploads/2023/07/dress-sneakers-men.jpg",
      category: "Footwear",
    },
  ],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productSlice.reducer;
