import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Input,
  Form,
  FormGroup,
  Label,
  Alert,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Spinner
} from "reactstrap";
import {
  removeFromCart,
  updateQuantity,
  updateComment,
  clearCart
} from "../../features/cart/cartSlice";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";

// ---------- helpers to support BOTH old and new cart shapes ----------

// price: prefers item.price, falls back to item.flower.price, always a number
const getPrice = (item) => {
  if (typeof item?.price === "number") return item.price;
  if (typeof item?.flower?.price === "number") return item.flower.price;

  const raw = item?.price ?? item?.flower?.price ?? 0;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
};

// qty: prefers item.quantity, falls back to item.qty, always >= 1
const getQty = (item) => {
  const raw = item?.quantity ?? item?.qty ?? 1;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return 1;
  return n;
};

// id: prefers item.id, falls back to item.flower._id
const getId = (item) => item?.id || item?.flower?._id;

// name: prefers item.name, falls back to item.flower.name
const getName = (item) => item?.name || item?.flower?.name || "Unknown flower";

// image url
const getImageUrl = (item) =>
  item?.imageUrl ||
  item?.image ||
  item?.flower?.imageUrl ||
  item?.flower?.image ||
  "";

// ---------------------------------------------------------------------

const Cart = () => {
  const rawItems = useSelector((state) => state.cart.items || []);
  const items = Array.isArray(rawItems) ? rawItems : [];

  const total = items.reduce(
    (sum, item) => sum + getPrice(item) * getQty(item),
    0
  );

  const [category, setCategory] = useState("Birthday");
  const [delivery, setDelivery] = useState("normal");
  const [gift, setGift] = useState(false);
  const [date, setDate] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  // 🌍 location state
  const [coords, setCoords] = useState(null); // { lat, lng }
  const [locLoading, setLocLoading] = useState(false);
  const [locError, setLocError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 🌍 ask browser for current location
  const handleGetLocation = () => {
    setLocError("");
    setCoords(null);

    if (!navigator.geolocation) {
      setLocError("Geolocation is not supported in this browser.");
      return;
    }

    setLocLoading(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lng: longitude });
        setLocLoading(false);
      },
      (err) => {
        console.error("Geolocation error:", err);
        if (err.code === 1) {
          setLocError("Permission denied – please allow location access.");
        } else if (err.code === 2) {
          setLocError("Position unavailable. Please try again.");
        } else if (err.code === 3) {
          setLocError("Location request timed out. Please try again.");
        } else {
          setLocError("Failed to get your location.");
        }
        setLocLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // 🌍 OpenStreetMap iframe URL
  const buildMapUrl = () => {
    if (!coords) return "";
    const lat = coords.lat;
    const lng = coords.lng;
    const delta = 0.01;
    const left = lng - delta;
    const bottom = lat - delta;
    const right = lng + delta;
    const top = lat + delta;

    return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lng}`;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!items.length) {
      setError("Cart is empty");
      return;
    }

    try {
      const body = {
        items: items.map((item) => ({
          flowerId: getId(item),
          qty: getQty(item),
          comment: item.comment || ""
        })),
        category,
        delivery,
        gift,
        date: date || undefined,
        location: coords ? { lat: coords.lat, lng: coords.lng } : undefined
      };

      const res = await api.post("/orders", body);
      dispatch(clearCart());
      setMessage("Order placed successfully!");
      navigate("/checkout-success", { state: { order: res.data } });
    } catch (err) {
      console.error("Place order error:", err);
      setError(
        err.response?.data?.message ||
          "Failed to place order. Please try again."
      );
    }
  };

  return (
    <Container className="mt-4 mb-5">
      <Row className="mb-3">
        <Col>
          <h2 className="fw-bold">Your Cart</h2>
          <p className="text-muted mb-0">
            Review your selected flowers, choose delivery, and confirm your
            order.
          </p>
        </Col>
      </Row>

      {error && <Alert color="danger">{error}</Alert>}
      {message && <Alert color="success">{message}</Alert>}

      {!items.length ? (
        <Row className="justify-content-center mt-4">
          <Col md={8}>
            <Card className="shadow-sm border-0">
              <CardBody className="text-center py-5">
                <h5 className="mb-2">Your cart is empty</h5>
                <p className="text-muted mb-3">
                  Browse the home page and add some beautiful flowers first.
                </p>
                <Button color="primary" onClick={() => navigate("/")}>
                  Go to Home
                </Button>
              </CardBody>
            </Card>
          </Col>
        </Row>
      ) : (
        <>
          <Row className="gy-4">
            {/* LEFT: Cart table */}
            <Col lg={8}>
              <Card className="shadow-sm border-0">
                <CardBody>
                  <Table responsive hover className="align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Flower</th>
                        <th>Price (OMR)</th>
                        <th style={{ width: 120 }}>Qty</th>
                        <th>Comment</th>
                        <th>Subtotal (OMR)</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, idx) => {
                        const id = getId(item) || idx;
                        const price = getPrice(item);
                        const qty = getQty(item);

                        return (
                          <tr key={id}>
                            <td>
                              <div className="d-flex align-items-center gap-3">
                                {getImageUrl(item) && (
                                  <img
                                    src={getImageUrl(item)}
                                    alt={getName(item)}
                                    style={{
                                      width: 60,
                                      height: 60,
                                      objectFit: "cover",
                                      borderRadius: 10
                                    }}
                                  />
                                )}
                                <span className="fw-semibold">
                                  {getName(item)}
                                </span>
                              </div>
                            </td>
                            <td>{price.toFixed(2)}</td>
                            <td>
                              <Input
                                type="number"
                                min="1"
                                value={qty}
                                onChange={(e) =>
                                  dispatch(
                                    updateQuantity({
                                      id: getId(item),
                                      quantity: Number(e.target.value) || 1
                                    })
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Input
                                type="text"
                                value={item.comment || ""}
                                placeholder="Optional message..."
                                onChange={(e) =>
                                  dispatch(
                                    updateComment({
                                      id: getId(item),
                                      comment: e.target.value
                                    })
                                  )
                                }
                              />
                            </td>
                            <td>{(price * qty).toFixed(2)}</td>
                            <td>
                              <Button
                                color="danger"
                                size="sm"
                                onClick={() =>
                                  dispatch(removeFromCart(getId(item)))
                                }
                              >
                                Remove
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </CardBody>
              </Card>
            </Col>

            {/* RIGHT: Summary + location + form */}
            <Col lg={4}>
              {/* Summary card */}
              <Card className="shadow-sm border-0 mb-4">
                <CardBody>
                  <CardTitle tag="h5" className="mb-3">
                    Order Summary
                  </CardTitle>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Items</span>
                    <span>{items.length}</span>
                  </div>
                  <div className="d-flex justify-content-between fw-bold fs-5 mb-2">
                    <span>Total</span>
                    <span>{total.toFixed(2)} OMR</span>
                  </div>
                </CardBody>
              </Card>

              {/* Location card */}
              <Card className="shadow-sm border-0 mb-4">
                <CardBody>
                  <CardTitle tag="h5">Delivery Location</CardTitle>
                  <CardText className="text-muted">
                    Use your current GPS location to help deliver your flowers
                    to the right place.
                  </CardText>

                  <Button
                    color="primary"
                    className="w-100"
                    onClick={handleGetLocation}
                    disabled={locLoading}
                  >
                    {locLoading ? (
                      <>
                        <Spinner size="sm" className="me-2" /> Getting
                        location…
                      </>
                    ) : (
                      "Use my current location"
                    )}
                  </Button>

                  {locError && (
                    <Alert color="danger" className="mt-3 mb-0">
                      {locError}
                    </Alert>
                  )}

                  {coords && (
                    <div className="mt-3">
                      <CardText className="mb-2 small text-muted">
                        <strong>Latitude:</strong> {coords.lat.toFixed(5)}{" "}
                        <strong>Longitude:</strong> {coords.lng.toFixed(5)}
                      </CardText>
                      <div
                        style={{
                          border: "1px solid #e5e7eb",
                          borderRadius: 10,
                          overflow: "hidden",
                          height: 220
                        }}
                      >
                        <iframe
                          title="Current location map"
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          scrolling="no"
                          src={buildMapUrl()}
                        />
                      </div>
                    </div>
                  )}
                </CardBody>
              </Card>

              {/* Order options form */}
              <Card className="shadow-sm border-0">
                <CardBody>
                  <CardTitle tag="h5" className="mb-3">
                    Order Options
                  </CardTitle>
                  <Form onSubmit={handlePlaceOrder}>
                    <FormGroup>
                      <Label for="category">Order Category</Label>
                      <Input
                        id="category"
                        type="select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option>Birthday</option>
                        <option>Anniversary</option>
                        <option>Graduation</option>
                        <option>Get Well Soon</option>
                        <option>Other</option>
                      </Input>
                    </FormGroup>

                    <FormGroup tag="fieldset" className="mt-3">
                      <legend className="fs-6 mb-2">Delivery Type</legend>
                      <FormGroup check className="mb-1">
                        <Input
                          type="radio"
                          name="delivery"
                          id="delivery-normal"
                          value="normal"
                          checked={delivery === "normal"}
                          onChange={(e) => setDelivery(e.target.value)}
                        />
                        <Label check htmlFor="delivery-normal">
                          Normal Delivery
                        </Label>
                      </FormGroup>
                      <FormGroup check>
                        <Input
                          type="radio"
                          name="delivery"
                          id="delivery-express"
                          value="express"
                          checked={delivery === "express"}
                          onChange={(e) => setDelivery(e.target.value)}
                        />
                        <Label check htmlFor="delivery-express">
                          Express Delivery
                        </Label>
                      </FormGroup>
                    </FormGroup>

                    <FormGroup check className="mt-3 mb-3">
                      <Input
                        type="checkbox"
                        id="gift"
                        checked={gift}
                        onChange={(e) => setGift(e.target.checked)}
                      />
                      <Label check htmlFor="gift">
                        This is a gift
                      </Label>
                    </FormGroup>

                    <FormGroup>
                      <Label for="date">Delivery Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </FormGroup>

                    <Button
                      color="success"
                      type="submit"
                      className="w-100 mt-3"
                    >
                      Place Order
                    </Button>
                  </Form>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
};

export default Cart;
