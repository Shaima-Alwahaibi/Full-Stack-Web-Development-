import React from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, ListGroup, ListGroupItem } from "reactstrap";

export default function About() {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8} lg={7}>
          <Card className="shadow-lg rounded-4 border-0">
            <CardBody className="p-4 p-md-5">
              <CardTitle tag="h2" className="mb-3 text-center">
                About Us
              </CardTitle>
              <p className="text-muted text-center mb-4">
                This project is built for the <strong>CSSE4103</strong> assignment using
                <strong> React</strong>, <strong>Redux Toolkit</strong>, <strong>Reactstrap</strong>, and{" "}
                <strong>Yup</strong>. It demonstrates cart management, profile editing, location-based checkout,
                and a modern front-end structure.
              </p>

              <h5 className="mt-3 mb-2">Developers</h5>
              <ListGroup flush>
                <ListGroupItem className="border-0 ps-0">
                  <strong>Front-end Developer</strong> – Your Name
                </ListGroupItem>
                <ListGroupItem className="border-0 ps-0">
                  <strong>Server-side Developer</strong> – Teammate Name
                </ListGroupItem>
                <ListGroupItem className="border-0 ps-0">
                  <strong>Database Designer</strong> – Teammate Name
                </ListGroupItem>
              </ListGroup>

              <p className="text-muted mt-4 mb-0 small">
                References: React Docs, Redux Toolkit Docs, Reactstrap, Formik &amp; Yup documentation.
              </p>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
