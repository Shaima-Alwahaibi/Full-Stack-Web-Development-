// src/components/pages/Login.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  Button,
  Card,
  CardBody,
  CardTitle,
  FormGroup,
  Label,
  Input,
  Container,
  Row,
  Col
} from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import { loginSchema } from "../../validation/schemas";
import { loginUser } from "../../features/user/userSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.user);

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="shadow-lg border-0 rounded-4">
            <CardBody className="p-4 p-md-5">
              <CardTitle tag="h3" className="text-center mb-4">
                Login
              </CardTitle>

              <Formik
                initialValues={{ email: "", password: "" }}
                validationSchema={loginSchema}
                onSubmit={async (values, { setSubmitting }) => {
                  const result = await dispatch(loginUser(values));
                  setSubmitting(false);
                  if (loginUser.fulfilled.match(result)) {
                    navigate("/");
                  }
                }}
              >
                {({ isSubmitting }) => (
                  <Form>
                    <FormGroup>
                      <Label for="email">Email</Label>
                      <Field
                        as={Input}
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                      />
                      <div className="text-danger small">
                        <ErrorMessage name="email" />
                      </div>
                    </FormGroup>

                    <FormGroup>
                      <Label for="password">Password</Label>
                      <Field
                        as={Input}
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter password"
                      />
                      <div className="text-danger small">
                        <ErrorMessage name="password" />
                      </div>
                    </FormGroup>

                    {error && (
                      <div className="text-danger small mb-2">
                        {typeof error === "string" ? error : "Login failed"}
                      </div>
                    )}

                    <Button
                      color="primary"
                      type="submit"
                      disabled={isSubmitting || loading}
                      className="w-100 mt-3"
                    >
                      {loading ? "Logging in..." : "Login"}
                    </Button>

                    <div className="text-center mt-3 small">
                      Don&apos;t have an account?{" "}
                      <Link to="/register">Register</Link>
                    </div>
                  </Form>
                )}
              </Formik>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
