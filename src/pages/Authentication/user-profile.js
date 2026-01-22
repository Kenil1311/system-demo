import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Alert,
  CardBody,
  Button,
  Label,
  Input,
  FormFeedback,
  Form,
} from "reactstrap";

// Formik Validation
import * as Yup from "yup";
import { useFormik } from "formik";

import withRouter from "../../components/Common/withRouter";

//redux
import { useSelector, useDispatch } from "react-redux";

//Import Breadcrumb
import Breadcrumb from "../../components/Common/Breadcrumb";

import avatar from "../../assets/images/users/avatar-1.jpg";
// actions
import { editProfile, resetProfileFlag } from "../../store/actions";
import { createSelector } from "reselect";
import { put } from "../../helpers/api_helper";
import { Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";

const UserProfile = props => {

  //meta title
  document.title = "Profile | Demo React Admin & Dashboard Template";

  const dispatch = useDispatch()

  const userprofileData = createSelector(
    (state) => state.Profile,
    (state) => ({
      error: state.error,
      success: state.success
    })
  );
  // Inside your component
  const { error, success } = useSelector(userprofileData);

  const [email, setemail] = useState("")
  const [name, setname] = useState("")
  const [idx, setidx] = useState(1)
  const [number, setnumber] = useState("")
  const [modal, setModal] = useState(false);
  const [modalType, setModalType] = useState("success"); // success | error
  const [modalMessage, setModalMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("authUser")) {
      if (process.env.REACT_APP_DEFAULTAUTH === "firebase") {
        const obj = JSON.parse(localStorage.getItem("authUser"));
        setname(obj.user.name);
        setnumber(obj.user.number);
      } else if (
        process.env.REACT_APP_DEFAULTAUTH === "fake" ||
        process.env.REACT_APP_DEFAULTAUTH === "jwt"
      ) {
        const obj = JSON.parse(localStorage.getItem("authUser"));
        setname(obj.user.name);
        setnumber(obj.user.phone);
      }
    }
  }, []);

  const validation = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,

    initialValues: {
      username: name || '',
      oldPassword: '',
      newPassword: '',
      confirmNewPassword: ''
    },
    validationSchema: Yup.object({
      oldPassword: Yup.string().required("Please Enter Your Current Password"),
      newPassword: Yup.string().required("Please Enter Your New Password"),
      confirmNewPassword: Yup.string()
        .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
        .required('Please confirm your new password'),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const result = await put('/auth/change-password', {
          oldPassword: values.oldPassword,
          newPassword: values.newPassword,
        });

        console.log("Result", result)
        if (result?.success == true) {
          console.log("hyy", )
          setModalType("success");
          setModalMessage(result.message || "Password updated successfully");
          setModal(true);
          validation.resetForm();
        } else {
          console.log("error", result?.message)
          setModalType("error");
          setModalMessage(
            result?.message || "Something went wrong"
          );
          setModal(true);
        }
      }
      catch (err) {
        console.log("Err", err)
        setModalType("error");
        setModalMessage(
          err.response?.data?.message || "Something went wrong"
        );
        setModal(true);
      }
      finally {
        setLoading(false);
      }
    },
  });

  const toggleModal = () => setModal(!modal);

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          {/* Render Breadcrumb */}
          <Breadcrumb title="Minia" breadcrumbItem="Profile" />

          <Row>
            <Col lg="12">
              {error && error ? <Alert color="danger">{error}</Alert> : null}
              {success ? <Alert color="success">{success}</Alert> : null}

              <Card>
                <CardBody>
                  <div className="d-flex">
                    <div className="ms-3">
                      <img
                        src={avatar}
                        alt=""
                        className="avatar-md rounded-circle img-thumbnail"
                      />
                    </div>
                    <div className="flex-grow-1 align-self-center ms-3">
                      <div className="text-muted">
                        <h5>{name}</h5>
                        <p className="mb-1">{number}</p>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>

          <h4 className="card-title mb-4">Change Password</h4>

          <Card>
            <CardBody>
              <Form
                className="form-horizontal"
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                  return false;
                }}
              >
                <div className="form-group">
                  <Label className="form-label">Curren Password</Label>
                  <Input
                    name="oldPassword"
                    className="form-control"
                    placeholder="Enter current password"
                    type="text"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.oldPassword || ""}
                    invalid={
                      validation.touched.oldPassword && validation.errors.oldPassword ? true : false
                    }
                  />
                  {validation.touched.oldPassword && validation.errors.oldPassword ? (
                    <FormFeedback type="invalid">{validation.errors.oldPassword}</FormFeedback>
                  ) : null}
                  <Input name="idx" value={idx} type="hidden" />
                </div>

                <div className="form-group mt-3">
                  <Label className="form-label">New Password</Label>
                  <Input
                    name="newPassword"
                    className="form-control"
                    placeholder="Enter new password"
                    type="text"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.newPassword || ""}
                    invalid={
                      validation.touched.newPassword && validation.errors.newPassword ? true : false
                    }
                  />
                  {validation.touched.newPassword && validation.errors.newPassword ? (
                    <FormFeedback type="invalid">{validation.errors.newPassword}</FormFeedback>
                  ) : null}
                  <Input name="idx" value={idx} type="hidden" />
                </div>


                <div className="form-group mt-3">
                  <Label className="form-label">Confirm New Password</Label>
                  <Input
                    name="confirmNewPassword"
                    className="form-control"
                    placeholder="Confirm New Password"
                    type="text"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.confirmNewPassword || ""}
                    invalid={
                      validation.touched.confirmNewPassword && validation.errors.confirmNewPassword ? true : false
                    }
                  />
                  {validation.touched.confirmNewPassword && validation.errors.confirmNewPassword ? (
                    <FormFeedback type="invalid">{validation.errors.confirmNewPassword}</FormFeedback>
                  ) : null}
                  <Input name="idx" value={idx} type="hidden" />
                </div>

                <div className="text-center mt-4">
                  <Button type="submit" color="primary" disabled={loading}>
                    {loading ? "Updating..." : "Update Password"}
                  </Button>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Container>
      </div>


      <Modal isOpen={modal} toggle={toggleModal} centered>
        <ModalHeader toggle={toggleModal}>
          {modalType === "success" ? "Success" : "Invalid"}
        </ModalHeader>

        <ModalBody className="text-center">
          <i
            className={`mdi ${modalType === "success"
              ? "mdi-check-circle text-success"
              : "mdi-alert-circle text-danger"
              }`}
            style={{ fontSize: 48 }}
          />
          <p className="mt-3">{modalMessage}</p>
        </ModalBody>

        <ModalFooter>
          <Button
            color={modalType === "success" ? "success" : "danger"}
            onClick={toggleModal}
          >
            OK
          </Button>
        </ModalFooter>
      </Modal>

    </React.Fragment>
  )
}

export default withRouter(UserProfile);
