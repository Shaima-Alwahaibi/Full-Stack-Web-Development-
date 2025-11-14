import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { registerSchema } from "../../validation/schemas";
import { registerUser } from "../../features/user/userSlice";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert
} from "reactstrap";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.user);

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      const result = await dispatch(registerUser(values));
      if (registerUser.fulfilled.match(result)) {
        navigate("/login");
      }
    }
  });

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="shadow-lg border-0 rounded-4">
            <CardBody className="p-4 p-md-5">
              <h3 className="mb-3 text-center">Create an Account</h3>
              {error && <Alert color="danger">{error}</Alert>}
              <Form onSubmit={formik.handleSubmit}>
                <FormGroup>
                  <Label for="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    invalid={formik.touched.name && !!formik.errors.name}
                  />
                  {formik.touched.name && formik.errors.name && (
                    <div className="text-danger small">
                      {formik.errors.name}
                    </div>
                  )}
                </FormGroup>
                <FormGroup>
                  <Label for="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    invalid={formik.touched.email && !!formik.errors.email}
                  />
                  {formik.touched.email && formik.errors.email && (
                    <div className="text-danger small">
                      {formik.errors.email}
                    </div>
                  )}
                </FormGroup>
                <FormGroup>
                  <Label for="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    invalid={
                      formik.touched.password && !!formik.errors.password
                    }
                  />
                  {formik.touched.password && formik.errors.password && (
                    <div className="text-danger small">
                      {formik.errors.password}
                    </div>
                  )}
                </FormGroup>
                <Button
                  type="submit"
                  color="primary"
                  block
                  disabled={status === "loading"}
                >
                  {status === "loading"
                    ? "Creating account..."
                    : "Register"}
                </Button>
              </Form>
              <p className="mt-3 text-center small mb-0">
                Already have an account?{" "}
                <Link to="/login">Login here</Link>
              </p>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
