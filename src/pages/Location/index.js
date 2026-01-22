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
    { "id": 0, "name": "102-Boston" },
    { "id": 1, "name": "105- S New England" },
    { "id": 2, "name": "108-Charlotte" },
    { "id": 3, "name": "109-Pittsburgh" },
    { "id": 4, "name": "115-Central Alabama" },
    { "id": 5, "name": "117-SoCal-San Diego" },
    { "id": 6, "name": "119-Phoenix" },
    { "id": 7, "name": "120-Long Island" },
    { "id": 8, "name": "121-Las Vegas" },
    { "id": 9, "name": "123-Indianapolis" },
    { "id": 10, "name": "126-Delaware" },
    { "id": 11, "name": "128-San Fran East Bay" },
    { "id": 12, "name": "130-Utah" },
    { "id": 13, "name": "134-Dallas" },
    { "id": 14, "name": "138-San Antonio" },
    { "id": 15, "name": "141-Tucson" },
    { "id": 16, "name": "144-Orlando/Central Fla" },
    { "id": 17, "name": "145 - San Joaquin" },
    { "id": 18, "name": "147 - LA West" },
    { "id": 19, "name": "149 - Orange County" },
    { "id": 20, "name": "150 - Chattanooga" },
    { "id": 21, "name": "151 - Milwaukee" },
    { "id": 22, "name": "152 - Idaho" },
    { "id": 23, "name": "153 - Oregon" },
    { "id": 24, "name": "154 - Eastern TN / Knox" },
    { "id": 25, "name": "155 - Georgia" },
    { "id": 26, "name": "158 - Washington State" },
    { "id": 27, "name": "160 - Detroit Metro" },
    { "id": 28, "name": "162 - Columbia" },
    { "id": 29, "name": "163 - Charleston" },
    { "id": 30, "name": "165 - DC LLC" },
    { "id": 31, "name": "166 - Richmond" },
    { "id": 32, "name": "167 - Maryland" },
    { "id": 33, "name": "168 - N Virginia" },
    { "id": 34, "name": "169 - Philadelphia / Wilson" },
    { "id": 35, "name": "170 - Tampa / Borrero" },
    { "id": 36, "name": "171 - New Jersey" },
    { "id": 37, "name": "172 - Houston / Vasseur" },
    { "id": 38, "name": "173 - Palm Beach" },
    { "id": 39, "name": "174 - Ft Lauderdale" },
    { "id": 40, "name": "175 - Reno / Williams" },
    { "id": 41, "name": "176 - Sac / Williams" },
    { "id": 42, "name": "177 - Huntsville" },
    { "id": 43, "name": "178 - Central Colorado" },
    { "id": 44, "name": "179 - Jacksonville - Henderson" },
    { "id": 45, "name": "180 - Columbus - KK" },
    { "id": 46, "name": "181 - SWest Oh - Cinci - KK" },
    { "id": 47, "name": "182 - Maryland North East" },
    { "id": 48, "name": "183 - Nebraska" },
    { "id": 49, "name": "185 - Hawaii" },
    { "id": 50, "name": "186 - Austin" },
    { "id": 51, "name": "187 - San Bernardino" },
    { "id": 52, "name": "189 - N Dallas / Goss" },
    { "id": 53, "name": "190 - DFW / Goss" },
    { "id": 54, "name": "191 - Nashville New" },
    { "id": 55, "name": "195 - Kansas City" }
]


const StatusGroup = [
    { label: "Active", value: true },
    { label: "Inactive", value: false },
];

const Location = () => {
    document.title = "Location | System 4";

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
            name: Yup.string().required("Location is required"),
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
            { Header: "Location", accessor: "name" },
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
                    <Breadcrumbs title="Location" breadcrumbItem="Location" />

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
                                        <ModalHeader toggle={toggle}>{isEdit ? "Edit Location" : "Add Location"}</ModalHeader>
                                        <ModalBody>
                                            <Form onSubmit={(e) => { e.preventDefault(); validation.handleSubmit(); }}>
                                                <Row>
                                                    <Col md="12">
                                                        <div className="mb-3">
                                                            <Label>
                                                                Location <span className="text-danger">*</span>
                                                            </Label>
                                                            <Input
                                                                name="name"
                                                                type="text"
                                                                placeholder="Enter Location"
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

export default Location;


