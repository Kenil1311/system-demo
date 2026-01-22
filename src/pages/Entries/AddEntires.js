import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
    Button,
    Col,
    Container,
    Form,
    FormFeedback,
    Input,
    Label,
    Row,
    UncontrolledDropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem,
} from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
/* ===================== OPTIONS ===================== */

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

const locations = [
    { id: 0, name: "102-Boston" },
    { id: 1, name: "105- S New England" },
    { id: 2, name: "108-Charlotte" },
    { id: 3, name: "109-Pittsburgh" },
    { id: 4, name: "115-Central Alabama" },
    { id: 5, name: "117-SoCal-San Diego" },
    { id: 6, name: "119-Phoenix" },
    { id: 7, name: "120-Long Island" },
    { id: 8, name: "121-Las Vegas" },
    { id: 9, name: "123-Indianapolis" }
    // (keep rest as-is)
];

const locationContacts = [
    { id: 1, name: "Owner" },
    { id: 2, name: "Staff" }
];

const typeOfContact = [
    { id: 1, name: "Email" },
    { id: 2, name: "Phone" },
    { id: 3, name: "In person" },
    { id: 4, name: "Text" },
    { id: 5, name: "Teams" }
];

const durationMinutes = [
    1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 90, 120, 180, 240, 300, 360, 420, 480
];

export default function AddEntries() {
    document.title = "Add Entries | System 4";

    const formik = useFormik({
        initialValues: {
            employee: "Alexa",
            location: "",
            locationContact: "",
            typeOfContact: "",
            durationMinutes: "",
            category: ""
        },
        validationSchema: Yup.object({
            location: Yup.string().required("Location is required"),
            locationContact: Yup.string().required("Location contact is required"),
            typeOfContact: Yup.string().required("Type of contact is required"),
            durationMinutes: Yup.string().required("Duration is required"),
            category: Yup.string().required("Category is required")
        }),
        onSubmit: (values) => {
            console.log("SUBMIT DATA 👉", values);
        }
    });

    return (
        <div className="page-content min-vh-100 d-flex flex-column">
            <Container fluid className="flex-grow-1">
                <Breadcrumbs title="Entries" breadcrumbItem="Add Entry" />

                <Form onSubmit={formik.handleSubmit}>
                    <Row>

                        <DropdownFormField
                            label="Location"
                            name="location"
                            formik={formik}
                            options={locations}
                            placeholder="Select Location"
                        />

                        <DropdownFormField
                            label="Location Contact"
                            name="locationContact"
                            formik={formik}
                            options={locationContacts}
                            placeholder="Select Contact"
                        />

                        <DropdownFormField
                            label="Type of Contact"
                            name="typeOfContact"
                            formik={formik}
                            options={typeOfContact}
                            placeholder="Select Type"
                        />

                        <DropdownFormField
                            label="Duration Minutes"
                            name="durationMinutes"
                            formik={formik}
                            options={durationMinutes.map(v => ({ id: v, name: `${v} minutes` }))}
                            placeholder="Select Duration"
                        />

                        <DropdownFormField
                            label="Category"
                            name="category"
                            formik={formik}
                            options={categories}
                            placeholder="Select Category"
                        />
                    </Row>

                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <Button
                            type="submit"
                            color="success"
                            disabled={!formik.isValid || formik.isSubmitting}
                        >
                            Save
                        </Button>
                    </div>
                </Form>
            </Container>
        </div>
    );
}

/* ===================== REUSABLE DROPDOWN ===================== */

const DropdownFormField = ({ label, name, formik, options, placeholder }) => {
    const value = formik.values[name];
    const error = formik.touched[name] && formik.errors[name];

    return (
        <Col md="4" className="mb-3">
            <Label className="fw-semibold">
                {label} <span className="text-danger">*</span>
            </Label>

            <UncontrolledDropdown>
                <DropdownToggle
                    caret
                    tag="div"
                    className={`form-control custom-dropdown d-flex justify-content-between align-items-center ${error ? "is-invalid" : ""
                        }`}
                >
                    {options.find(o => o.id === value)?.name || placeholder}
                    <i className="mdi mdi-chevron-down" />
                </DropdownToggle>

                <DropdownMenu className="w-100" style={{ maxHeight: 250, overflowY: "auto" }}>
                    {options.map(opt => (
                        <DropdownItem
                            key={opt.id}
                            onClick={() => {
                                formik.setFieldValue(name, opt.id);
                                formik.setFieldTouched(name, true);
                            }}
                        >
                            {opt.name}
                        </DropdownItem>
                    ))}
                </DropdownMenu>
            </UncontrolledDropdown>

            {error && <FormFeedback className="d-block">{formik.errors[name]}</FormFeedback>}
        </Col>
    );
};
