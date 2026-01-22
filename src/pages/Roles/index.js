import React, { useEffect, useState, useMemo, Fragment } from "react";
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
    Button,
    Card
} from "reactstrap";
import Select from "react-select";
import * as Yup from "yup";
import { useFormik } from "formik";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DeleteModal from "../../components/Common/DeleteModal";
import { ToastContainer } from "react-toastify";
import TableContainer from "../../components/Common/TableContainer";
import { useNavigate } from "react-router-dom";

const DATA = [
    { name: "Owner" },
    { name: "Executive Manager" },
    { name: "Manager" },
    { name: "Employee" },
]

const StatusGroup = [
    { label: "Active", value: true },
    { label: "Inactive", value: false },
];

const Role = () => {
    document.title = "Role | System 4";

    const navigate = useNavigate();

    const [isEdit, setIsEdit] = useState(false);
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);

    const [categoryInitialValues, setCategoryInitialValues] = useState({
        name: "",
        isactive: true,
    });


    // Formik + Yup
    const validation = useFormik({
        enableReinitialize: true,
        initialValues: categoryInitialValues,
        validationSchema: Yup.object({
            name: Yup.string().required("name is required"),
        }),
        onSubmit: (values) => {
            // if (values?.id) {
            //     // 🧠 Compare current values with initial values
            //     const changedFields = Object.keys(values).reduce((diff, key) => {
            //         const currentValue = values[key];
            //         const initialValue = categoryInitialValues[key];

            //         // Deep compare arrays (like theatre_ids)
            //         const isArrayEqual = Array.isArray(currentValue) && Array.isArray(initialValue)
            //             ? currentValue.length === initialValue.length &&
            //             currentValue.every((v, i) => v === initialValue[i])
            //             : false;

            //         if (
            //             (!Array.isArray(currentValue) && currentValue !== initialValue) ||
            //             (Array.isArray(currentValue) && !isArrayEqual)
            //         ) {
            //             diff[key] = currentValue;
            //         }
            //         return diff;
            //     }, {});

            //     if (Object.keys(changedFields).length > 0) {
            //         dispatch(updateMenuCategory({ id: values.id, updatedData: values }));
            //     }
            // } else {
            //     dispatch(createMenuCategory(values));
            // }
            setModal(false);
            validation.resetForm();
        },
    });

    const columns = useMemo(
        () => [
            {
                Header: "#",
                Cell: ({ row }) => <strong>{row.index + 1}</strong>
            },
            { Header: "Name", accessor: "name" },
            {
                Header: "Status",
                accessor: "isactive",
                Cell: ({ value }) => (
                    <span className={`badge bg-${"success"}`}>
                        Active
                    </span>
                )
            },
            {
                Header: "Created At",
                accessor: "created_at",
                Cell: ({ value }) =>
                    new Date().toLocaleString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                    })
            },
            {
                Header: "Action",
                Cell: (cellProps) => {
                    const row = cellProps.row.original;
                    return (
                        <div className="d-flex gap-2">
                            <button className="btn btn-sm" onClick={() => handleEditClick(row)}>
                                <i className="mdi mdi-pencil-outline text-warning" style={{ fontSize: "20px" }}></i>
                            </button>
                            <button className="btn btn-sm" onClick={() => onClickDelete(row)}>
                                <i className="mdi mdi-delete-outline text-danger" style={{ fontSize: "20px" }}></i>
                            </button>
                        </div>
                    );
                }
            }
        ],
        [navigate]
    );

    const toggle = () => {
        if (modal) {
            setIsEdit(false);
            setCategoryInitialValues({
                name: "",
                isactive: true,
            });
        }
        setModal(!modal);
    };

    const handleEditClick = (category) => {
        setIsEdit(true);
        setCategoryInitialValues({ ...category });
        setModal(true);
    };

    const onClickDelete = (name) => {
        setDeleteModal(true);
    };

    const handleDelete = () => {
        setDeleteModal(false);
    };

    return (
        <Fragment>
            <DeleteModal
                show={deleteModal}
                onDeleteClick={handleDelete}
                onCloseClick={() => setDeleteModal(false)}
            />
            <div className="page-content">
                <Container fluid>
                    <Breadcrumbs title="Roles" breadcrumbItem="Roles" />

                    <Row>
                        <Col lg="12">
                            <Row>
                                <Col xl="12">
                                    <TableContainer
                                        columns={columns}
                                        data={DATA}
                                        isGlobalFilter={true}
                                        isAddUserList={true}
                                        customPageSize={10}
                                        isTheatreFilter={true}
                                        isAddOptions={true}
                                        className="table align-middle datatable dt-responsive table-check nowrap"
                                        toggle={toggle}
                                    />

                                    {/* Add/Edit Modal */}
                                    <Modal isOpen={modal} toggle={toggle} centered size='md'>
                                        <ModalHeader toggle={toggle}>{isEdit ? "Edit Role" : "Add Role"}</ModalHeader>
                                        <ModalBody>
                                            <Form onSubmit={(e) => { e.preventDefault(); validation.handleSubmit(); }}>
                                                <Row>
                                                    <Col md="12">
                                                        <div className="mb-3">
                                                            <Label>
                                                                Name <span className="text-danger">*</span>
                                                            </Label>
                                                            <Input
                                                                name="name"
                                                                type="text"
                                                                placeholder="Enter Name"
                                                                onChange={validation.handleChange}
                                                                onBlur={validation.handleBlur}
                                                                value={validation.values.name}
                                                                invalid={validation.touched.name && !!validation.errors.name}
                                                            />
                                                            <FormFeedback>{validation.errors.name}</FormFeedback>
                                                        </div>
                                                    </Col>

                                                    <Col md="12">
                                                        <div className="mb-3">
                                                            <Label>
                                                                Status <span className="text-danger">*</span>
                                                            </Label>
                                                            <Select
                                                                name="isactive"
                                                                value={StatusGroup.find(s => s.value === validation.values.isactive)}
                                                                onChange={(selectedOption) =>
                                                                    validation.setFieldValue("isactive", selectedOption.value)
                                                                }
                                                                options={StatusGroup}
                                                                classNamePrefix="custom-select"
                                                                className="react-select-container"
                                                            />
                                                        </div>
                                                    </Col>
                                                </Row>

                                                <div className="text-end">
                                                    <Button type="submit" color="success">
                                                        Save
                                                    </Button>
                                                </div>
                                            </Form>
                                        </ModalBody>
                                    </Modal>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Container>
                <ToastContainer />
            </div >
        </Fragment >
    );
};

export default Role;


