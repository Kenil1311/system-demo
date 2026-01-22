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
    {
        id: 1,
        email: "akubec@system4.com",
        name: "Alex",
        role: "Manager",
        assignedManager: "",
        categories: [
            { category: "Lead Gen", is_permission: true },
            { category: "SEO", is_permission: true },
            { category: "Web Site", is_permission: true },
            { category: "IT Problem", is_permission: true },
            { category: "Email Problem", is_permission: true },
            { category: "Email New", is_permission: true },
            { category: "New Hire Set Up", is_permission: true }
        ]
    },
    {
        id: 2,
        email: "bnaegle@system4.com",
        name: "Blake",
        role: "Employee",
        categories: [
            { category: "Sales Training", is_permission: true },
            { category: "Operations Training", is_permission: true },
            { category: "Sales Pricing", is_permission: true },
            { category: "Employee Issues", is_permission: true },
            { category: "Sales Issues", is_permission: true },
            { category: "Operations Issues", is_permission: true },
            { category: "NA - Jan-New", is_permission: true },
            { category: "NA JAN- Issue", is_permission: true },
            { category: "Power Sales", is_permission: true },
            { category: "Software Training", is_permission: true },
            { category: "WOM", is_permission: true },
            { category: "Partner Vendor", is_permission: true }
        ]
    },
    {
        id: 3,
        email: "jsackett@system4.com",
        name: "Jackie",
        role: "Manager",
        categories: [
            { category: "Accounting Training", is_permission: true },
            { category: "Software Training", is_permission: true },
            { category: "QBO Training", is_permission: true },
            { category: "QBO Issues", is_permission: true },
            { category: "NA Payments", is_permission: true },
            { category: "Royalty Payments", is_permission: true }
        ]
    },
    {
        id: 4,
        email: "ahalstead@system4.com",
        name: "Alysa",
        role: "Employee",
        assignedManager: "Alex",
        categories: []
    },
    {
        id: 5,
        email: "bmoledor@system4.com",
        name: "Bryan",
        role: "Manager",
        categories: [
            { category: "NA - Jan-New", is_permission: true },
            { category: "NA JAN- Issue", is_permission: true },
            { category: "NA - RM New", is_permission: true },
            { category: "NA - RM Issue", is_permission: true },
            { category: "MS 360", is_permission: true },
            { category: "NA Pricing", is_permission: true },
            { category: "WOM - New", is_permission: true },
            { category: "WOM - Issue", is_permission: true }
        ]
    },
    {
        id: 6,
        email: "stevek@system4.com",
        name: "Steve",
        role: "Employee",
        assignedManager: "Alex",
        categories: [
            { category: "NA - New", is_permission: true },
            { category: "NA Issue", is_permission: true },
            { category: "NA - RM New", is_permission: true },
            { category: "NA - RM Issue", is_permission: true },
            { category: "MS 360", is_permission: true },
            { category: "NA Pricing", is_permission: true },
            { category: "WOM - New", is_permission: true },
            { category: "WOM - Issue", is_permission: true },
            { category: "Lead Gen", is_permission: true },
            { category: "SEO", is_permission: true },
            { category: "Web Site", is_permission: true }
        ]
    },
    {
        id: 7,
        email: "lrockwell@system4.com",
        name: "Laura",
        role: "Manager",
        categories: [
            { category: "NA - Jan-New", is_permission: true },
            { category: "NA JAN- Issue", is_permission: true },
            { category: "NA - WOM New", is_permission: true },
            { category: "NA - WOM Issue", is_permission: true },
            { category: "NA - JAN - Monthly", is_permission: true },
            { category: "Partner Vendor", is_permission: true }
        ]
    },
    {
        id: 8,
        email: "cabraham@system4.com",
        name: "Chelsea",
        role: "Employee",
        assignedManager: "Laura",
        categories: [
            { category: "NA - Jan-New", is_permission: true },
            { category: "NA JAN- Issue", is_permission: true },
            { category: "NA - WOM New", is_permission: true },
            { category: "NA - WOM Issue", is_permission: true },
            { category: "NA - JAN - Monthly", is_permission: true },
            { category: "Partner Vendor", is_permission: true }
        ]
    },
    {
        id: 9,
        email: "amucurio@system4.com",
        name: "Austin",
        role: "Employee",
        assignedManager: "Laura",
        categories: [
            { category: "NA - Jan-New", is_permission: true },
            { category: "NA JAN- Issue", is_permission: true },
            { category: "NA - WOM New", is_permission: true },
            { category: "NA - WOM Issue", is_permission: true },
            { category: "NA - JAN - Monthly", is_permission: true },
            { category: "Partner Vendor", is_permission: true }
        ]
    },
    {
        id: 10,
        email: "skubec@system4.com",
        name: "Scott",
        role: "Executive Manager",
        categories: [
            { category: "NA - Jan-New", is_permission: true },
            { category: "NA JAN- Issue", is_permission: true },
            { category: "NA - WOM New", is_permission: true },
            { category: "NA - WOM Issue", is_permission: true },
            { category: "Software Issue", is_permission: true },
            { category: "Software Enhancements", is_permission: true },
            { category: "Software Training", is_permission: true },
            { category: "User Issue", is_permission: true },
            { category: "Sales Training", is_permission: true },
            { category: "Operations Training", is_permission: true },
            { category: "Sales Pricing", is_permission: true },
            { category: "Employee Issues", is_permission: true },
            { category: "Sales Issues", is_permission: true },
            { category: "Operations Issues", is_permission: true },
            { category: "Lead Gen", is_permission: true },
            { category: "SEO", is_permission: true },
            { category: "Web Site", is_permission: true },
            { category: "MS 360", is_permission: true },
            { category: "NA Pricing", is_permission: true },
            { category: "NA Payments", is_permission: true },
            { category: "Royalty Payments", is_permission: true },
            { category: "IT Problem", is_permission: true },
            { category: "Email Problem", is_permission: true },
            { category: "Email New", is_permission: true },
            { category: "Power Sales", is_permission: true },
            { category: "WOM", is_permission: true },
            { category: "Franch Agreement", is_permission: true },
            { category: "Franch Transfer", is_permission: true },
            { category: "Franch Sales", is_permission: true },
            { category: "Management of Franch", is_permission: true },
            { category: "Franch Compliance", is_permission: true },
            { category: "Partner Vendor", is_permission: true }
        ]
    },
    {
        id: 11,
        email: "dkubec@system4.com",
        name: "Deborah",
        role: "Executive Manager",
        categories: [
            { category: "NA - Jan-New", is_permission: true },
            { category: "NA JAN- Issue", is_permission: true },
            { category: "NA - WOM New", is_permission: true },
            { category: "NA - WOM Issue", is_permission: true },
            { category: "Software Issue", is_permission: true },
            { category: "Software Enhancements", is_permission: true },
            { category: "Software Training", is_permission: true },
            { category: "User Issue", is_permission: true },
            { category: "Sales Training", is_permission: true },
            { category: "Operations Training", is_permission: true },
            { category: "Sales Pricing", is_permission: true },
            { category: "Employee Issues", is_permission: true },
            { category: "Sales Issues", is_permission: true },
            { category: "Operations Issues", is_permission: true }
        ]
    },
    {
        id: 12,
        email: "jasons@system4.com",
        name: "Jason",
        role: "Employee",
        categories: [
            { category: "Software Issue", is_permission: true },
            { category: "Software Enhancements", is_permission: true },
            { category: "Software Training", is_permission: true },
            { category: "User Issue", is_permission: true },
            { category: "Software Partner Enhancement", is_permission: true }
        ]
    },
    {
        id: 13,
        email: "pkubec@system4.com",
        name: "Phil",
        role: "Executive Manager",
        categories: []
    }
];

const StatusGroup = [
    { label: "Active", value: true },
    { label: "Inactive", value: false },
];

const RoleGroup = [
    { label: "Owner", value: "Owner" },
    { label: "Executive Manager", value: "Executive Manager" },
    { label: "Manager", value: "Manager" },
    { label: "Employee", value: "Employee" },
];

const ManagerGroup = [
    { label: "Laura", value: "Laura" },
    { label: "Jackie", value: "Jackie" },
    { label: "Bryan", value: "Bryan" },
    { label: "Alex", value: "Alex" },
];

const categories = [
    { id: 1, name: "NA - Jan New" },
    { id: 2, name: "NA - Jan Issue" },
    { id: 3, name: "NA - WOM New" },
    { id: 4, name: "NA - WOM Issue" },

    { id: 5, name: "Software Issue" },
    { id: 6, name: "Software Enhancements" },
    { id: 7, name: "Software Training" },

    { id: 8, name: "User Issue" },

    { id: 9, name: "Sales Training" },
    { id: 10, name: "Sales Pricing" },
    { id: 11, name: "Sales Issues" },
    { id: 12, name: "Power Sales" },

    { id: 13, name: "Operations Training" },
    { id: 14, name: "Operations Issues" },

    { id: 15, name: "Employee Issues" },

    { id: 16, name: "Lead Generation" },
    { id: 17, name: "SEO" },
    { id: 18, name: "Website" },

    { id: 19, name: "MS 360" },

    { id: 20, name: "NA Pricing" },
    { id: 21, name: "NA Payments" },
    { id: 22, name: "Royalty Payments" },

    { id: 23, name: "IT Problem" },

    { id: 24, name: "Email Problem" },
    { id: 25, name: "Email New" },

    { id: 26, name: "WOM" },

    { id: 27, name: "Franchise Agreement" },
    { id: 28, name: "Franchise Transfer" },
    { id: 29, name: "Franchise Sales" },
    { id: 30, name: "Management of Franchise" },
    { id: 31, name: "Franchise Compliance" },

    { id: 32, name: "Accounting Training" },

    { id: 33, name: "QBO Training" },
    { id: 34, name: "QBO Issues" },

    { id: 35, name: "Partner Vendor" }
];

const Users = () => {
    document.title = "Users | System 4";

    const navigate = useNavigate();

    const [isEdit, setIsEdit] = useState(false);
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(true);

    const [userInitialValues, setUserInitialValues] = useState({
        name: "",
        email: "",
        role: "Employee",
        categories: "",
        assignedManager: "Laura",
        isactive: true,
    });

    // Formik + Yup
    const validation = useFormik({
        enableReinitialize: true,
        initialValues: userInitialValues,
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
            { Header: "Email", accessor: "email" },
            { Header: "Role", accessor: "role" },
            {
                Header: "Categories",
                accessor: "categories",
                Cell: ({ row }) => (
                    <>
                        {row.original.categories?.map((cat, index) => (
                            <span
                                key={index}
                                className="badge bg-light p-1 me-1"
                                style={{
                                    display: "inline-block",
                                    maxWidth: "150px",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    color: "var(--bs-table-color)"
                                }}
                            >
                                {cat.category || "-"}
                            </span>
                        ))}
                    </>
                )
            },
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
            setUserInitialValues({
                name: "",
                email: "",
                role: "Employee",
                categories: "",
                assignedManager: "Laura",
                isactive: true,
            });
        }
        setModal(!modal);
    };

    const handleEditClick = (user) => {
        setIsEdit(true);
        setUserInitialValues({ ...user });
        setModal(true);
    };

    const onClickDelete = (name) => {
        setDeleteModal(true);
    };

    const handleDelete = () => {
        setDeleteModal(false);
    };

    const togglePermission = (categoryName) => {
        const currentCategories = Array.isArray(validation.values.categories)
            ? validation.values.categories
            : [];

        const updated = [...currentCategories];

        const index = updated.findIndex(
            (bp) => bp.category === categoryName
        );

        if (index !== -1) {
            updated[index] = {
                ...updated[index],
                is_permission: !updated[index].is_permission
            };
        } else {
            updated.push({
                category: categoryName,
                is_permission: true
            });
        }

        validation.setFieldValue("categories", updated);
    };

    const isChecked = (categoryName) => {
        return Array.isArray(validation?.values?.categories) &&
            validation.values.categories.some(
                (bp) => bp.category === categoryName && bp.is_permission === true
            );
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
                    <Breadcrumbs title="Users" breadcrumbItem="Users" />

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
                                    <Modal isOpen={modal} toggle={toggle} centered size='xl'>
                                        <ModalHeader toggle={toggle}>{isEdit ? "Edit User" : "Add User"}</ModalHeader>
                                        <ModalBody>
                                            <Form onSubmit={(e) => { e.preventDefault(); validation.handleSubmit(); }}>
                                                <Row>
                                                    <Col md="6">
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

                                                    <Col md="6">
                                                        <div className="mb-3">
                                                            <Label>
                                                                Email <span className="text-danger">*</span>
                                                            </Label>
                                                            <Input
                                                                name="email"
                                                                type="email"
                                                                placeholder="Enter Email"
                                                                onChange={validation.handleChange}
                                                                onBlur={validation.handleBlur}
                                                                value={validation.values.email}
                                                                invalid={validation.touched.email && !!validation.errors.email}
                                                            />
                                                            <FormFeedback>{validation.errors.email}</FormFeedback>
                                                        </div>
                                                    </Col>

                                                    <Col md="6">
                                                        <div className="mb-3">
                                                            <Label>
                                                                Role <span className="text-danger">*</span>
                                                            </Label>
                                                            <Select
                                                                name="role"
                                                                value={RoleGroup.find(s => s.value === validation.values.role)}
                                                                onChange={(selectedOption) =>
                                                                    validation.setFieldValue("role", selectedOption.value)
                                                                }
                                                                options={RoleGroup}
                                                                classNamePrefix="custom-select"
                                                                className="react-select-container"
                                                            />
                                                        </div>
                                                    </Col>

                                                    {validation.values.role == "Employee" && (<Col md="6">
                                                        <div className="mb-3">
                                                            <Label>
                                                                Assigned Manager <span className="text-danger">*</span>
                                                            </Label>
                                                            <Select
                                                                name="assignedManager"
                                                                value={ManagerGroup.find(s => s.value === validation.values.assignedManager)}
                                                                onChange={(selectedOption) =>
                                                                    validation.setFieldValue("assignedManager", selectedOption.assignedManager)
                                                                }
                                                                options={ManagerGroup}
                                                                classNamePrefix="custom-select"
                                                                className="react-select-container"
                                                            />
                                                        </div>
                                                    </Col>)}

                                                    <Col md="6">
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

                                                <Row className="mt-4">
                                                    <Col lg="12">
                                                        <div
                                                            className="d-flex justify-content-between align-items-center border-bottom py-2"
                                                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                                                            style={{ cursor: "pointer" }}
                                                        >
                                                            <Label className="mb-0">
                                                                Categories
                                                            </Label>

                                                            <div className="d-flex align-items-center gap-2">
                                                                <i className={`mdi ${isCategoryOpen ? "mdi-chevron-up" : "mdi-chevron-down"}`} />
                                                            </div>
                                                        </div>

                                                        {isCategoryOpen && (
                                                            <div className="mt-2 row">
                                                                {categories.map((b) => (
                                                                    <div key={b.id} className="col-md-3">
                                                                        <div
                                                                            className="d-flex align-items-center px-2 py-2 border mb-2"
                                                                            onClick={() => togglePermission(b.name)}
                                                                            style={{ cursor: "pointer", gap: "10px" }}
                                                                        >
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={isChecked(b.name)}
                                                                                readOnly
                                                                            />
                                                                            <span>{b.name}</span>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>

                                                        )}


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

export default Users;


