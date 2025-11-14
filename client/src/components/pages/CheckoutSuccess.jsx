import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";

const CheckoutSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={7} lg={6}>
          <Card className="shadow-lg border-0 rounded-4 text-center">
            <CardBody className="p-4 p-md-5">
              <div className="display-4 mb-3">✅</div>
              <h2 className="mb-3">Order Placed Successfully!</h2>
              {order && (
                <>
                  <p className="mt-2 mb-1 text-muted">
                    Order ID: <strong>{order._id}</strong>
                  </p>
                  <p className="mb-3">
                    Total: <strong>{order.total.toFixed(2)} OMR</strong>
                  </p>
                </>
              )}
              <p className="text-muted mb-4">
                Thank you for shopping with Flower Shop. You can track your
                orders from your profile.
              </p>
              <Button tag={Link} to="/" color="primary">
                Back to Home
              </Button>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CheckoutSuccess;
