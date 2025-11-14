// client/src/components/pages/FlowerDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Container, Row, Col, Button, Alert, Spinner, Card, CardBody } from "reactstrap";
import api from "../../api/api";
import { addToCart } from "../../features/cart/cartSlice";

const FlowerDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [flower, setFlower] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFlower = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await api.get(`/flowers/${id}`);
        setFlower(res.data);
      } catch (err) {
        console.error("Flower details error:", err);
        setError("Failed to load flower details.");
      } finally {
        setLoading(false);
      }
    };

    fetchFlower();
  }, [id]);

  const handleAddToCart = () => {
    if (!flower) return;
    dispatch(
      addToCart({
        id: flower._id || flower.id,
        name: flower.name,
        price: flower.price,
        imageUrl: flower.imageUrl,
        image: flower.imageUrl || flower.image,
        qty: 1
      })
    );
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner /> Loading...
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert color="danger">{error}</Alert>
      </Container>
    );
  }

  if (!flower) {
    return (
      <Container className="py-5">
        <Alert color="warning">Flower not found.</Alert>
      </Container>
    );
  }

  const imageSrc =
    flower.imageUrl ||
    flower.image ||
    "https://via.placeholder.com/600x400?text=Flower";

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={10} lg={9}>
          <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
            <Row className="g-0">
              <Col md={6}>
                <div
                  style={{
                    height: "100%",
                    minHeight: 320,
                    backgroundColor: "#f8f9fa"
                  }}
                  className="d-flex align-items-center justify-content-center"
                >
                  <img
                    src={imageSrc}
                    alt={flower.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </Col>
              <Col md={6}>
                <CardBody className="p-4">
                  <h2 className="mb-2">{flower.name}</h2>
                  <p className="text-muted mb-2">
                    {flower.category && (
                      <>
                        <strong>Category:</strong> {flower.category}
                      </>
                    )}
                  </p>
                  <h4 className="text-primary mb-3">
                    OMR {flower.price?.toFixed(2)}
                  </h4>
                  <p className="mb-3">{flower.description}</p>
                  <p className="text-secondary mb-4">
                    <strong>Stock:</strong> {flower.stock ?? 0}
                  </p>

                  <Button color="primary" onClick={handleAddToCart}>
                    Add to Cart
                  </Button>
                </CardBody>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default FlowerDetails;
