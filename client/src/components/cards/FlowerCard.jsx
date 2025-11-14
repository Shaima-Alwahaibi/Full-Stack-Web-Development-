// src/components/cards/FlowerCard.jsx
import React, { useState, useMemo } from "react";
import {
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardText,
  Button,
  Input,
  Row,
  Col
} from "reactstrap";
import { useNavigate } from "react-router-dom";

/**
 * Single flower card (unchanged)
 */
const FlowerCard = ({ flower, onAdd }) => {
  const navigate = useNavigate();

  if (!flower) return null;

  const handleDetails = () => {
    // 👉 go to details page for this flower
    navigate(`/flowers/${flower._id}`);
  };

  return (
    <Card>
      {flower.imageUrl && (
        <CardImg
          top
          src={flower.imageUrl}
          alt={flower.name}
          style={{ height: 220, objectFit: "cover" }}
        />
      )}
      <CardBody>
        <CardTitle tag="h5">{flower.name}</CardTitle>
        <CardText>{flower.description}</CardText>
        <CardText>
          <strong>{flower.price.toFixed(2)} OMR</strong> &nbsp;| Stock:{" "}
          {flower.stock}
        </CardText>
        <div className="d-flex justify-content-between">
          <Button color="primary" size="sm" onClick={() => onAdd(flower)}>
            Add to Cart
          </Button>
          <Button color="secondary" size="sm" onClick={handleDetails}>
            Details
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

/**
 * 🔍 Search + grid of FlowerCard
 * Use this in the Home page so the search appears only with the flower cards.
 */
export const FlowerGridWithSearch = ({ flowers = [], onAdd }) => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return flowers;

    return flowers.filter((f) => {
      const name = f.name?.toLowerCase() || "";
      const category = f.category?.toLowerCase() || "";
      return name.includes(term) || category.includes(term);
    });
  }, [flowers, search]);

  return (
    <>
      <Input
        className="mb-3"
        placeholder="Search flowers by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Row>
        {filtered.map((flower) => (
          <Col md={4} className="mb-4" key={flower._id || flower.id}>
            <FlowerCard flower={flower} onAdd={onAdd} />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default FlowerCard;
