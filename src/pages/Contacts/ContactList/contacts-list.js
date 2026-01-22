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
  InputGroup,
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
import { getSocket, initiateSocket } from "../../../socket";
import { toast, ToastContainer } from "react-toastify";
import countryList from 'react-select-country-list'
import Select from 'react-select'
import { getStates } from "country-state-picker";
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const CustomerList = () => {
  document.title = "User List | Demo";

  const dispatch = useDispatch();
  const [contact, setContact] = useState();
  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("in");

  const options = useMemo(() => countryList().getData(), [])

  const states = getStates(selectedCountry).map(state => ({
    label: state,
    value: state,
  }));

  const countryCodes = [
    { code: "+1", name: "USA / Canada" },
    { code: "+7", name: "Russia / Kazakhstan" },
    { code: "+20", name: "Egypt" },
    { code: "+27", name: "South Africa" },
    { code: "+30", name: "Greece" },
    { code: "+31", name: "Netherlands" },
    { code: "+32", name: "Belgium" },
    { code: "+33", name: "France" },
    { code: "+34", name: "Spain" },
    { code: "+36", name: "Hungary" },
    { code: "+39", name: "Italy" },
    { code: "+40", name: "Romania" },
    { code: "+41", name: "Switzerland" },
    { code: "+43", name: "Austria" },
    { code: "+44", name: "United Kingdom" },
    { code: "+45", name: "Denmark" },
    { code: "+46", name: "Sweden" },
    { code: "+47", name: "Norway" },
    { code: "+48", name: "Poland" },
    { code: "+49", name: "Germany" },
    { code: "+52", name: "Mexico" },
    { code: "+54", name: "Argentina" },
    { code: "+55", name: "Brazil" },
    { code: "+56", name: "Chile" },
    { code: "+57", name: "Colombia" },
    { code: "+58", name: "Venezuela" },
    { code: "+60", name: "Malaysia" },
    { code: "+61", name: "Australia" },
    { code: "+62", name: "Indonesia" },
    { code: "+63", name: "Philippines" },
    { code: "+64", name: "New Zealand" },
    { code: "+65", name: "Singapore" },
    { code: "+66", name: "Thailand" },
    { code: "+81", name: "Japan" },
    { code: "+82", name: "South Korea" },
    { code: "+84", name: "Vietnam" },
    { code: "+86", name: "China" },
    { code: "+90", name: "Turkey" },
    { code: "+91", name: "India" },
    { code: "+92", name: "Pakistan" },
    { code: "+93", name: "Afghanistan" },
    { code: "+94", name: "Sri Lanka" },
    { code: "+95", name: "Myanmar" },
    { code: "+98", name: "Iran" },
  ];

  const [countryCode, setCountryCode] = useState("+91");
  const changeHandler = (filed, value) => {
    validation.setFieldValue(filed, value?.label)
  }

  const user = JSON.parse(localStorage.getItem("authUser"))?.user?.role;
  // validation
  const validation = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,

    initialValues: {
      id: contact?.id || "",
      full_name: contact?.full_name || "",
      email: contact?.email || "",
      mobile_number: contact?.mobile_number || "",
      dob: contact?.dob || "",
      city: contact?.city || "",
      state: contact?.state || "Gujarat",
      county: contact?.county || "India",
      pincode: contact?.pincode || "",
      address: contact?.address || "",
      password: "",
      country_code: contact?.country_code || "+91",
    },


    validationSchema: Yup.object({
      full_name: Yup.string()
        .required("Full name is required"),

      mobile_number: Yup.string()
        .required("Mobile number is required"),

      dob: Yup.date()
        .required("Date of birth is required"),

      city: Yup.string()
        .required("City is required"),

      state: Yup.string()
        .required("State is required"),

      pincode: Yup.string()
        .required("Pincode is required"),

      address: Yup.string()
        .required("Address is required"),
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
    // 1️⃣ Initialize socket
    initiateSocket();
    const socket = getSocket();
    console.log("socket connected in reseller list", socket);

    // 2️⃣ Listen to reseller_added event
    socket.on("reseller_added", (data) => {
      toast.success(`New reseller added`);
      dispatch(getEmployes())
    });

    socket.on("reseller_update", (data) => {
      dispatch(getEmployes())
      toast.info(`reseller updated`);
    });

    socket.on("reseller_delete", (data) => {
      dispatch(getEmployes())
      toast.info(`reseller deleted`);
    });

    return () => {
      socket.off("reseller_added");
      socket.off("reseller_update");
      socket.off("reseller_delete");

    };
  }, []);

  const columns = useMemo(
    () => [
      {
        Header: "Demo Key",
        accessor: "demo_key",
        Cell: ({ value }) => (
          <div className="d-flex align-items-center gap-2">
            <span>{value}</span>

            <i
              className="mdi mdi-content-copy text-primary"
              style={{ cursor: "pointer" }}
              onClick={() => {
                navigator.clipboard?.writeText(value);
                toast.success("Demo key copied!");
              }}
              title="Copy"
            />
          </div>
        ),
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
      // {
      //   Header: "Email",
      //   accessor: "email",
      //   Cell: ({ row }) => (
      //     <h5 className="font-size-14 mb-0 text-dark">
      //       {row.original.email}
      //     </h5>
      //   ),
      // },

      {
        Header: "Mobile",
        accessor: "mobile_number",
        Cell: ({ row }) => {
          const value = row.original.mobile_number;      // mobile number
          const countryCode = row.original.country_code != null ? row.original.country_code : ""; // country code

          if (!value) return "—";

          // Show full number for admin
          if (user === "Admin") {
            return `${countryCode} ${value}`;
          }

          // Mask all except last 4 digits for non-admins
          const last4 = value.slice(-4);
          const masked = "*".repeat(value.length - 4) + last4;
          return `${countryCode} ${masked}`;
        }
      },
      {
        Header: "DOB",
        accessor: "dob",
        Cell: ({ value }) => new Date(value)?.toLocaleDateString()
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
        Header: "Country",
        accessor: "county",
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

  const countryCodeOptions = countryCodes.map((item) => ({
    label: `${item.name} (${item.code})`,
    value: item.code,
  }));

  const handleUserClick = (user) => {
    setContact({
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      dob: user.dob ? user.dob.split("T")[0] : "",
      mobile_number: user.mobile_number,
      city: user.city,
      state: user.state,
      pincode: user.pincode,
      address: user.address,
      country_code: user.country_code || "+91",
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

  //delete reseller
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
          <Breadcrumbs title="Contacts" breadcrumbItem="Reseller List" />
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
                    name={"RellerList"}
                  />

                  <Modal isOpen={modal} toggle={toggleModal} size="xl">
                    <ModalHeader toggle={toggleModal} tag="h4">
                      {!!isEdit ? "Edit Reseller" : "Add Reseller"}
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

                          {/* Full Name */}
                          <Col md={6}>
                            <div className="mb-3">
                              <Label className="form-label">Full Name</Label>
                              <Input
                                name="full_name"
                                type="text"
                                placeholder="Enter Full Name"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.full_name || ""}
                                invalid={validation.touched.full_name && validation.errors.full_name}
                              />
                              <FormFeedback>{validation.errors.full_name}</FormFeedback>
                            </div>
                          </Col>

                          <Col md={6}>
                            <div className="mb-3">
                              <Label className="form-label">Date of Birth</Label>
                              <Input
                                name="dob"
                                type="date"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.dob || ""}
                                invalid={validation.touched.dob && validation.errors.dob}
                              />
                              <FormFeedback>{validation.errors.dob}</FormFeedback>
                            </div>
                          </Col>
                          {/* Mobile Number */}

                          <Col md={2}>
                            <div className="mb-3">
                              <Label className="form-label">Country Code</Label>

                              <Select
                                placeholder="Select country code"
                                options={countryCodeOptions}
                                value={
                                  validation.values.country_code
                                    ? {
                                      label: validation.values.country_code,
                                      value: validation.values.country_code,
                                    }
                                    : null
                                }
                                onChange={(val) =>
                                  validation.setFieldValue("country_code", val.value)
                                }
                              />

                              <FormFeedback>
                                {validation.errors.country_code}
                              </FormFeedback>
                            </div>
                          </Col>

                          <Col md={10}>
                            <div className="mb-3">
                              <Label className="form-label">Mobile Number</Label>
                              {/* Phone Number Input */}
                              <Input
                                type="text"
                                name="mobile_number"
                                placeholder="Enter mobile number"
                                value={validation.values.mobile_number || ""}
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                invalid={
                                  validation.touched.mobile_number &&
                                  validation.errors.mobile_number
                                }
                              />

                              <FormFeedback>{validation.errors.mobile_number}</FormFeedback>
                            </div>
                          </Col>


                          {/* Date of Birth */}


                          <Col md={12}>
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
                                invalid={validation.touched.address && validation.errors.address}
                              />
                              <FormFeedback>{validation.errors.address}</FormFeedback>
                            </div>
                          </Col>
                          <Col md={6}>
                            <div className="mb-3">
                              <Label className="form-label">City</Label>
                              <Input
                                name="city"
                                type="text"
                                placeholder="Enter City"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.city || ""}
                                invalid={validation.touched.city && validation.errors.city}
                              />
                              <FormFeedback>{validation.errors.city}</FormFeedback>
                            </div>
                          </Col>
                          <Col md={6}>
                            <div className="mb-3">
                              <Label className="form-label">State</Label>
                              <Select placeholder="Select state" options={states} value={{ label: validation?.values.state, value: validation?.values.state }} onChange={(val) => changeHandler("state", val)} />

                              <FormFeedback>{validation.errors.state}</FormFeedback>
                            </div>
                          </Col>
                          <Col md={6}>
                            <div className="mb-3">
                              <Label className="form-label">Country</Label>
                              <Select options={options} placeholder="Select country" value={{ label: validation?.values?.county, value: validation?.values?.county }} onChange={(val) => changeHandler("county", val)} />
                              <FormFeedback>{validation.errors.state}</FormFeedback>
                            </div>
                          </Col>

                          {/* State */}


                          {/* Pincode */}
                          <Col md={6}>
                            <div className="mb-3">
                              <Label className="form-label">Pincode</Label>
                              <Input
                                name="pincode"
                                type="text"
                                placeholder="Enter Pincode"
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.pincode || ""}
                                invalid={validation.touched.pincode && validation.errors.pincode}
                              />
                              <FormFeedback>{validation.errors.pincode}</FormFeedback>
                            </div>
                          </Col>

                          {/* Address - Full Width */}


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
                  <ToastContainer />

                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default CustomerList;
