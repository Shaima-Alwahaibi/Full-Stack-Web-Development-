import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { profileSchema } from "../../validation/schemas";
import { fetchProfile, updateProfile } from "../../features/user/userSlice";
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

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [status, setStatus] = React.useState("idle");
  const [message, setMessage] = React.useState(null);

  useEffect(() => {
    if (!user) {
      dispatch(fetchProfile());
    }
  }, [user, dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: user?.name || "",
      email: user?.email || "",
      password: ""
    },
    validationSchema: profileSchema,
    onSubmit: async (values) => {
      setStatus("loading");
      setMessage(null);
      const payload = {
        name: values.name,
        email: values.email
      };
      if (values.password) {
        payload.password = values.password;
      }
      const result = await dispatch(updateProfile(payload));
      if (updateProfile.fulfilled.match(result)) {
        setStatus("succeeded");
        setMessage("Profile updated successfully.");
      } else {
        setStatus("failed");
        setMessage("Failed to update profile.");
      }
    }
  });

  return (
    <Container className="mt-4 mb-5">
      <Row className="justify-content-center">
        <Col md={7} lg={6}>
          <Card className="shadow-lg border-0 rounded-4">
            <CardBody className="p-4 p-md-5">
              <h3 className="mb-3 text-center">My Profile</h3>
              {message && (
                <Alert
                  color={status === "succeeded" ? "success" : "danger"}
                >
                  {message}
                </Alert>
              )}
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
                  <Label for="password">
                    New Password (leave empty to keep current)
                  </Label>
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
                  color="primary"
                  block
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Saving..." : "Save Changes"}
                </Button>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
