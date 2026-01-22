import React, { useEffect, useState, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import TableContainer from "../../../components/Common/TableContainer";

import {
  Col,
  Container,
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Label,
  Input,
  FormFeedback,
  UncontrolledTooltip,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  UncontrolledDropdown,
  NavLink,
} from "reactstrap";

import * as Yup from "yup";
import { useFormik } from "formik";

import { Email, Tags, Projects, Img } from "./contactlistCol";

//Import Breadcrumb
import Breadcrumbs from "../../../components/Common/Breadcrumb";
import DeleteModal from "../../../components/Common/DeleteModal";

import { isEmpty } from "lodash";

//redux
import { useSelector, useDispatch } from "react-redux";
import { createSelector } from "reselect";
import { addNewEmploye, deleteEmploye, getEmployes, updateEmploye } from "../../../store/Employe/actions";

const EmployeeList = () => {
  document.title = "User List | Demo React Admin & Dashboard Template";

  const dispatch = useDispatch();
  const [contact, setContact] = useState();
  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  // validation
  const validation = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,

    initialValues: {
      id: contact?.id || "",
      full_name: contact?.full_name || "",
      mobile_number: contact?.mobile_number || "",
      city: contact?.city || "",
      email: contact?.email || "",
      state: contact?.state || "",
      pincode: contact?.pincode || "",
      address: contact?.address || "",
      password: "",
    },

    validationSchema: Yup.object({
      full_name: Yup.string().required("Please enter full name"),

      email: Yup.string()
        .email("Please enter valid email")
        .required("Please enter email"),

      password: Yup.string().when("id", {
        is: (id) => !id, // ADD mode
        then: (schema) =>
          schema
            .required("Please enter password")
            .min(6, "Password must be at least 6 characters"),
        otherwise: (schema) => schema.notRequired(), // EDIT mode
      }),

      mobile_number: Yup.string(),
      city: Yup.string(),
      state: Yup.string(),
      pincode: Yup.string(),
      address: Yup.string(),
    }),


    onSubmit: (values) => {
      if (values.id) {
        dispatch(updateEmploye(values));
      } else {
        dispatch(addNewEmploye(values));
      }
      setModal(false);

    },
  });

  const contactlistData = createSelector(

    (state) => state.contacts,
    (state) => ({
      users: state.users,
    })
  );
  // Inside your component
  const users = useSelector((state) => state.employe.employes);

  useEffect(() => {
    console.log("users data", validation);
  }, [validation]);

  const columns = useMemo(
    () => [
      {
        Header: "#",
        Cell: () => {
          return <input type="checkbox" className="form-check-input" />;
        },
      },

      {
        Header: "Demo Key",
        accessor: "demo_key"
      },

      {
        Header: "Name",
        accessor: "full_name",
        Cell: ({ row }) => (
          <h5 className="font-size-14 mb-0 text-dark">
            {row.original.full_name}
          </h5>
        ),
      },
      {
        Header: "Email",
        accessor: "email",
        Cell: ({ row }) => (
          <h5 className="font-size-14 mb-0 text-dark">
            {row.original.email}
          </h5>
        ),
      },

      {
        Header: "Mobile",
        accessor: "mobile_number",
        Cell: ({ value }) => value || "—"
      },

      {
        Header: "City",
        accessor: "city",
        Cell: ({ value }) => value || "—"
      },

      {
        Header: "State",
        accessor: "state",
        Cell: ({ value }) => value || "—"
      },
      {
        Header: "Created By",
        accessor: "created_by"
      },

      {
        Header: "Created At",
        accessor: "created_at",
        Cell: ({ value }) => new Date(value).toLocaleString()
      },

      {
        Header: "Updated At",
        accessor: "updated_at",
        Cell: ({ value }) => new Date(value).toLocaleString()
      },

      {
        Header: "Action",
        Cell: (cellProps) => (
          <div className="d-flex gap-3">
            <i
              className="mdi mdi-pencil font-size-18 text-success"
              onClick={() => handleUserClick(cellProps.row.original)}
            ></i>

            <i
              className="mdi mdi-delete font-size-18 text-danger"
              onClick={() => onClickDelete(cellProps.row.original)}
            ></i>
          </div>
        ),
      },
    ],
    []
  );


  useEffect(() => {

    dispatch(getEmployes());

  }, [dispatch]);

  const toggle = () => {
    setModal(!modal);
  };

  const handleUserClick = (user) => {
    setContact({
      id: user.id,
      full_name: user.full_name,
      email: user.email,          // ✅ added
      mobile_number: user.mobile_number,
      city: user.city,
      state: user.state,
      pincode: user.pincode,
      address: user.address,
    });


    setIsEdit(true);
    setModal(true);
  };


  var node = useRef();
  const onPaginationPageChange = (page) => {
    if (
      node &&
      node.current &&
      node.current.props &&
      node.current.props.pagination &&
      node.current.props.pagination.options
    ) {
      node.current.props.pagination.options.onPageChange(page);
    }
  };

  //delete customer
  const [deleteModal, setDeleteModal] = useState(false);

  const onClickDelete = (users) => {
    setContact(users)
    setDeleteModal(true);
  };

  const handleDeleteUser = () => {
    dispatch(deleteEmploye(contact.id))
    onPaginationPageChange(1);
    setDeleteModal(false);
  };

  const handleUserClicks = () => {
    setIsEdit(false);
    toggle();
  };

  const toggleModal = () => {
    if (modal) {
      setIsEdit(false);
      validation.resetForm();
    }
    setModal(!modal);
  };

  const keyField = "id";

  return (
    <React.Fragment>
      <DeleteModal
        show={deleteModal}
        onDeleteClick={handleDeleteUser}
        onCloseClick={() => setDeleteModal(false)}
      />
      <div className="page-content">
        <Container fluid>
          {/* Render Breadcrumbs */}
          <Breadcrumbs title="Contacts" breadcrumbItem="User List" />
          <Row>
            <Col lg="12">

              <Row>
                <Col xl="12">
                  <TableContainer
                    columns={columns}
                    data={users}
                    isGlobalFilter={true}
                    isAddUserList={true}
                    customPageSize={10}
                    className="table align-middle datatable dt-responsive table-check nowrap"
                    toggle={toggleModal}
                  />

                  <Modal isOpen={modal} toggle={toggle}>
                    <ModalHeader toggle={toggle} tag="h4">
                      {!!isEdit ? "Edit Employee" : "Add Employee"}
                    </ModalHeader>

                    <ModalBody>
                      <Form
                        onSubmit={(e) => {
                          e.preventDefault();
                          validation.handleSubmit();
                          return false;
                        }}
                      >
                        <Row>
                          <Col xs={12}>

                            {/* Full Name */}
                            <div className="mb-3">
                              <Label className="form-label">Full Name</Label>
                              <Input
                                name="full_name"
                                type="text"
                                placeholder="Enter Full Name"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.full_name || ""}
                                invalid={
                                  validation.touched.full_name &&
                                  validation.errors.full_name
                                }
                              />
                              <FormFeedback>
                                {validation.errors.full_name}
                              </FormFeedback>
                            </div>
                            {/* Email */}
                            <div className="mb-3">
                              <Label className="form-label">Email</Label>
                              <Input
                                name="email"
                                type="email"
                                placeholder="Enter Email"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.email || ""}
                                invalid={
                                  validation.touched.email &&
                                  validation.errors.email
                                }
                              />
                              <FormFeedback>
                                {validation.errors.email}
                              </FormFeedback>
                            </div>
                            {/* Password */}
                            <div className="mb-3">
                              <Label className="form-label">
                                Password 
                              </Label>
                              <Input
                                name="password"
                                type="password"
                                placeholder="Enter Password"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.password || ""}
                                invalid={
                                  validation.touched.password &&
                                  validation.errors.password
                                }
                              />
                              <FormFeedback>
                                {validation.errors.password}
                              </FormFeedback>
                            </div>

                            {/* Mobile Number */}
                            <div className="mb-3">
                              <Label className="form-label">Mobile Number</Label>
                              <Input
                                name="mobile_number"
                                type="text"
                                placeholder="Enter Mobile Number"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.mobile_number || ""}
                                invalid={
                                  validation.touched.mobile_number &&
                                  validation.errors.mobile_number
                                }
                              />
                              <FormFeedback>
                                {validation.errors.mobile_number}
                              </FormFeedback>
                            </div>

                            {/* City */}
                            <div className="mb-3">
                              <Label className="form-label">City</Label>
                              <Input
                                name="city"
                                type="text"
                                placeholder="Enter City"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.city || ""}
                                invalid={
                                  validation.touched.city &&
                                  validation.errors.city
                                }
                              />
                              <FormFeedback>
                                {validation.errors.city}
                              </FormFeedback>
                            </div>

                            {/* State */}
                            <div className="mb-3">
                              <Label className="form-label">State</Label>
                              <Input
                                name="state"
                                type="text"
                                placeholder="Enter State"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.state || ""}
                                invalid={
                                  validation.touched.state &&
                                  validation.errors.state
                                }
                              />
                              <FormFeedback>
                                {validation.errors.state}
                              </FormFeedback>
                            </div>

                            {/* Pincode */}
                            <div className="mb-3">
                              <Label className="form-label">Pincode</Label>
                              <Input
                                name="pincode"
                                type="text"
                                placeholder="Enter Pincode"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.pincode || ""}
                                invalid={
                                  validation.touched.pincode &&
                                  validation.errors.pincode
                                }
                              />
                              <FormFeedback>
                                {validation.errors.pincode}
                              </FormFeedback>
                            </div>

                            {/* Address */}
                            <div className="mb-3">
                              <Label className="form-label">Address</Label>
                              <Input
                                name="address"
                                type="textarea"
                                placeholder="Enter Address"
                                rows="3"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.address || ""}
                                invalid={
                                  validation.touched.address &&
                                  validation.errors.address
                                }
                              />
                              <FormFeedback>
                                {validation.errors.address}
                              </FormFeedback>
                            </div>

                          </Col>
                        </Row>

                        {/* Submit Button */}
                        <Row>
                          <Col>
                            <div className="text-end">
                              <button type="submit" className="btn btn-success save-user">
                                Save
                              </button>
                            </div>
                          </Col>
                        </Row>

                      </Form>
                    </ModalBody>
                  </Modal>

                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default EmployeeList;
