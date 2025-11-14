// src/components/pages/Home.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Spinner, Alert } from "reactstrap";
import { fetchFlowers } from "../../features/flowers/flowerSlice";
import { addToCart } from "../../features/cart/cartSlice";
import { FlowerGridWithSearch } from "../cards/FlowerCard";

const Home = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.flowers);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchFlowers());
    }
  }, [status, dispatch]);

  const handleAdd = (flower) => {
    dispatch(addToCart({ flower, qty: 1 }));
  };

  return (
    <Container className="mt-4 mb-5">
      <h2 className="mb-2 fw-bold">Available Flowers</h2>
      <p className="text-muted mb-4">
        Browse our collection and add your favourite bouquets to the cart.
      </p>
      {status === "loading" && <Spinner />}
      {error && <Alert color="danger">{error}</Alert>}

      {/* 🔍 Search is here, only on the flower cards page */}
      <FlowerGridWithSearch flowers={items} onAdd={handleAdd} />
    </Container>
  );
};

export default Home;
