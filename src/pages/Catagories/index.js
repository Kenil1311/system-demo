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
    { name: "NA - Jan-New" },
    { name: "NA - JAN- Issue" },
    { name: "NA - WOM New" },
    { name: "NA - WOM-Issue" },
    { name: "Software Issue" },
    { name: "Software Enhancements" },
    { name: "Software Training" },
    { name: "User Issue" },
    { name: "Sales Training" },
    { name: "Operations Training" },
    { name: "Sales Pricing" },
    { name: "Employee Issues" },
    { name: "Sales Issues" },
    { name: "Operations Issues" },
    { name: "Lead Gen" },
    { name: "SEO" },
    { name: "Web Site" },
    { name: "MS 360" },
    { name: "NA Pricing" },
    { name: "NA Payments" },
    { name: "Royalty Payments" },
    { name: "IT Problem" },
    { name: "Email Problem" },
    { name: "Email New" },
    { name: "Power Sales" },
    { name: "WOM" },
    { name: "Franch Agreement" },
    { name: "Franch Transfer" },
    { name: "Franch Sales" },
    { name: "Management of Franch" },
    { name: "Franch Compliance" },
    { name: "Accounting Training" },
    { name: "Software Training" },
    { name: "QBO Training" },
    { name: "QBO Issues" },
    { name: "Partner Vendor" }
]

const StatusGroup = [
    { label: "Active", value: true },
    { label: "Inactive", value: false },
];

const Catagories = () => {
    document.title = "Catagories | System";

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


    // const exportDisplayedTableData = (rows, prepareRow) => {
    //     if (!rows || rows.length === 0) return;

    //     // Define headers (ignore Action column)
    //     const headers = [
    //         "#", "Image", "Category Name", "Description",
    //         "Theatres", "Is Display", "Date"
    //     ];

    //     const csvRows = [headers.join(",")];

    //     rows.forEach((row, index) => {
    //         prepareRow(row); // must call before using row.cells

    //         const original = row.original; // raw data

    //         // Map IDs to display names
    //         const image = IMAGE_BASE + original?.image_url;

    //         const theatreIds = original?.theatre_ids || [];
    //         if (!Array.isArray(theatreIds) || theatreIds.length === 0) return "-";

    //         // Filter matched theatres
    //         const matchedTheatres = theatres.filter((t) =>
    //             theatreIds.some((id) => String(id) === String(t.id))
    //         );

    //         // Join names with comma
    //         const theatreNames = matchedTheatres
    //             .map((t) => `${t.name} - ${t.branch}`)
    //             .join(", ");


    //         const is_display = original?.is_display ? "YES" : "NO";
    //         const date = new Date(original.created_at).toLocaleString("en-US", {
    //             month: "short",
    //             day: "numeric",
    //             year: "numeric",
    //             hour: "2-digit",
    //             minute: "2-digit",
    //         });

    //         const rowValues = [
    //             index + 1,
    //             image,
    //             original?.name,
    //             original?.description,
    //             theatreNames,
    //             is_display,
    //             date,
    //         ];

    //         // Escape quotes for CSV
    //         csvRows.push(rowValues.map(v => `"${v}"`).join(","));
    //     });

    //     // Create CSV blob and download
    //     const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });

    //     const now = new Date();
    //     const timestamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;


    //     const link = document.createElement("a");
    //     link.href = URL.createObjectURL(blob);
    //     link.setAttribute("download", `menu_categories_${timestamp}.csv`);
    //     document.body.appendChild(link);
    //     link.click();
    //     document.body.removeChild(link);
    // };

    return (
        <Fragment>
            <DeleteModal
                show={deleteModal}
                onDeleteClick={handleDelete}
                onCloseClick={() => setDeleteModal(false)}
            />
            <div className="page-content">
                <Container fluid>
                    <Breadcrumbs title="Catagories" breadcrumbItem="Catagories" />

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
                                        <ModalHeader toggle={toggle}>{isEdit ? "Edit Catagory" : "Add Catagory"}</ModalHeader>
                                        <ModalBody>
                                            <Form onSubmit={(e) => { e.preventDefault(); validation.handleSubmit(); }}>
                                                <Row>
                                                    <Col md="12">
                                                        <div className="mb-3">
                                                            <Label>Name *</Label>
                                                            <Input
                                                                name="name"
                                                                type="text"
                                                                placeholder="Enter category name"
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
                                                            <Label>Status</Label>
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

export default Catagories;