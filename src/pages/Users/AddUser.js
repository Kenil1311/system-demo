import { useFormik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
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
import * as Yup from "yup";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useDispatch, useSelector } from "react-redux";
import { getActiveBranches, getBranches } from "../../store/Branch/actions";
import { getRoles } from "../../store/Roles/actions";
import { addNewUser } from "../../store/actions";

export default function AddUser() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    document.title = "Add User - DEMO";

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
        { id: 102, name: "Boston" },
        { id: 105, name: "S New England" },
        { id: 108, name: "Charlotte" },
        { id: 109, name: "Pittsburgh" },
        { id: 115, name: "Central Alabama" },
        { id: 117, name: "SoCal - San Diego" },
        { id: 119, name: "Phoenix" },
        { id: 120, name: "Long Island" },
        { id: 121, name: "Las Vegas" },
        { id: 123, name: "Indianapolis" },
        { id: 126, name: "Delaware" },
        { id: 128, name: "San Fran East Bay" },
        { id: 130, name: "Utah" },
        { id: 134, name: "Dallas" },
        { id: 138, name: "San Antonio" },
        { id: 141, name: "Tucson" },
        { id: 144, name: "Orlando / Central FL" },
        { id: 145, name: "San Joaquin" },
        { id: 147, name: "LA West" },
        { id: 149, name: "Orange County" },
        { id: 150, name: "Chattanooga" },
        { id: 151, name: "Milwaukee" },
        { id: 152, name: "Idaho" },
        { id: 153, name: "Oregon" },
        { id: 154, name: "Eastern TN / Knox" },
        { id: 155, name: "Georgia" },
        { id: 158, name: "Washington State" },
        { id: 160, name: "Detroit Metro" },
        { id: 162, name: "Columbia" },
        { id: 163, name: "Charleston" },
        { id: 165, name: "DC LLC" },
        { id: 166, name: "Richmond" },
        { id: 167, name: "Maryland" },
        { id: 168, name: "N Virginia" },
        { id: 169, name: "Philadelphia / Wilson" },
        { id: 170, name: "Tampa / Borrero" },
        { id: 171, name: "New Jersey" },
        { id: 172, name: "Houston / Vasseur" },
        { id: 173, name: "Palm Beach" },
        { id: 174, name: "Ft Lauderdale" },
        { id: 175, name: "Reno / Williams" },
        { id: 176, name: "Sac / Williams" },
        { id: 177, name: "Huntsville" },
        { id: 178, name: "Central Colorado" },
        { id: 179, name: "Jacksonville / Henderson" },
        { id: 180, name: "Columbus - KK" },
        { id: 181, name: "SWest OH / Cinci - KK" },
        { id: 182, name: "Maryland North East" },
        { id: 183, name: "Nebraska" },
        { id: 185, name: "Hawaii" },
        { id: 186, name: "Austin" },
        { id: 187, name: "San Bernardino" },
        { id: 189, name: "N Dallas / Goss" },
        { id: 190, name: "DFW / Goss" },
        { id: 191, name: "Nashville New" },
        { id: 195, name: "Kansas City" }
    ];

    const typeofcontent = [
        { id: 1, name: "Email" },
        { id: 2, name: "Phone" },
        { id: 3, name: "In person" },
        { id: 4, name: "Text" },
        { id: 5, name: "Teams" }
    ];

    const locationContacts = [
        { id: 1, name: "Owner" },
        { id: 2, name: "Staff" }
    ];

    const durationMinutes = [
        { id: 1, value: 1 },
        { id: 5, value: 5 },
        { id: 10, value: 10 },
        { id: 15, value: 15 },
        { id: 20, value: 20 },
        { id: 25, value: 25 },
        { id: 30, value: 30 },
        { id: 40, value: 40 },
        { id: 50, value: 50 },
        { id: 60, value: 60 },
        { id: 90, value: 90 },
        { id: 120, value: 120 },
        { id: 180, value: 180 },
        { id: 240, value: 240 },
        { id: 300, value: 300 },
        { id: 360, value: 360 },
        { id: 420, value: 420 },
        { id: 480, value: 480 }
    ];


    const roles = useSelector((state) => state.role.roles);

    const [isBranchOpen, setIsBranchOpen] = useState(false);

    const initialValues = useMemo(
        () => ({
            username: "",
            email: "",
            password: "",
            role: roles[0]?.id,
            isactive: true,
            branchPermissions: [],
        }),
        []
    );

    const validation = useFormik({
        initialValues,
        validationSchema: Yup.object({
            username: Yup.string().required("Please enter name"),
            email: Yup.string().email("Invalid email").required("Please enter email"),
            password: Yup.string().required("Please enter password"),
            branchPermissions: Yup.array()
                .min(1, "Please select at least one branch")
        }),
        onSubmit: (values) => {
            dispatch(addNewUser(values));
            navigate("/users");
        },
    });

    // Toggle branch permission
    const togglePermission = (branchId) => {
        const updated = [...validation.values.branchPermissions];
        const index = updated.findIndex((bp) => bp.branch_id === branchId);

        if (index !== -1) {
            updated[index].can_view = !updated[index].can_view;
        } else {
            updated.push({ branch_id: branchId, can_view: true });
        }

        validation.setFieldValue("branchPermissions", updated);
    };

    const isChecked = (branchId) =>
        validation.values.branchPermissions.some(
            (bp) => bp.branch_id === branchId && bp.can_view
        );

    return (
        <div className="page-content">
            <Container fluid>
                <Breadcrumbs title="Entries" breadcrumbItem="Entries" />

                <Form
                    onSubmit={(e) => {
                        e.preventDefault();
                        validation.handleSubmit();
                    }}
                >
                    <Row>
                        <Col md="4">
                            <div className="mb-3">
                                <Label>Employee</Label>
                                <Input
                                    name="username"
                                    value={"Alexa"}
                                    disabled
                                    readOnly
                                />
                            </div>
                        </Col>

                        <Col md="4">
                            <div className="mb-3">
                                <Label>Location</Label>

                                <UncontrolledDropdown>
                                    <DropdownToggle
                                        caret
                                        tag="div"
                                        className="form-control custom-dropdown d-flex justify-content-between align-items-center"
                                    >
                                        {
                                            locations.find(
                                                loc => loc.id === validation.values.location
                                            )?.name || "Select Location"
                                        }
                                        <i className="mdi mdi-chevron-down" />
                                    </DropdownToggle>

                                    <DropdownMenu
                                        className="w-100"
                                        style={{
                                            maxHeight: "250px",
                                            overflowY: "auto"
                                        }}
                                    >
                                        {locations.map((loc) => (
                                            <DropdownItem
                                                key={loc.id}
                                                onClick={() =>
                                                    validation.setFieldValue("location", loc.id)
                                                }
                                            >
                                                {loc.name}
                                            </DropdownItem>
                                        ))}
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                        </Col>



                        <Col md="4">
                            <div className="mb-3">
                                <Label>Location Contact</Label>

                                <UncontrolledDropdown>
                                    <DropdownToggle
                                        caret
                                        tag="div"
                                        className="form-control custom-dropdown d-flex justify-content-between align-items-center"
                                    >
                                        {
                                            locationContacts.find(
                                                lc => lc.id === validation.values.locationContact
                                            )?.name || "Select Contact Type"
                                        }
                                        <i className="mdi mdi-chevron-down" />
                                    </DropdownToggle>

                                    <DropdownMenu
                                        className="w-100"
                                        style={{
                                            maxHeight: "200px",
                                            overflowY: "auto"
                                        }}
                                    >
                                        {locationContacts.map((lc) => (
                                            <DropdownItem
                                                key={lc.id}
                                                onClick={() =>
                                                    validation.setFieldValue("locationContact", lc.id)
                                                }
                                            >
                                                {lc.name}
                                            </DropdownItem>
                                        ))}
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                        </Col>


                        <Col md="4">
                            <div className="mb-3">
                                <Label>Type of Contact</Label>

                                <UncontrolledDropdown>
                                    <DropdownToggle
                                        caret
                                        tag="div"
                                        className="form-control custom-dropdown d-flex justify-content-between align-items-center"
                                    >
                                        {
                                            typeofcontent.find(
                                                t => t.id === validation.values.typeOfContact
                                            )?.name || "Select Type"
                                        }
                                        <i className="mdi mdi-chevron-down" />
                                    </DropdownToggle>

                                    <DropdownMenu className="w-100">
                                        {typeofcontent.map((type) => (
                                            <DropdownItem
                                                key={type.id}
                                                onClick={() =>
                                                    validation.setFieldValue("typeOfContact", type.id)
                                                }
                                            >
                                                {type.name}
                                            </DropdownItem>
                                        ))}
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                        </Col>

                        <Col md="4">
                            <div className="mb-3">
                                <Label>Duration Minutes</Label>

                                <UncontrolledDropdown>
                                    <DropdownToggle
                                        caret
                                        tag="div"
                                        className="form-control custom-dropdown d-flex justify-content-between align-items-center"
                                    >
                                        {
                                            durationMinutes.find(
                                                d => d.value === validation.values.durationMinutes
                                            )?.value
                                                ? `${validation.values.durationMinutes} minutes`
                                                : "Select Duration"
                                        }
                                        <i className="mdi mdi-chevron-down" />
                                    </DropdownToggle>

                                    <DropdownMenu className="w-100">
                                        {durationMinutes.map((d) => (
                                            <DropdownItem
                                                key={d.id}
                                                onClick={() =>
                                                    validation.setFieldValue("durationMinutes", d.value)
                                                }
                                            >
                                                {d.value} minutes
                                            </DropdownItem>
                                        ))}
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                        </Col>

                        <Col md="4">
                            <div className="mb-3">
                                <Label>Category</Label>

                                <UncontrolledDropdown>
                                    <DropdownToggle
                                        caret
                                        tag="div"
                                        className="form-control custom-dropdown d-flex justify-content-between align-items-center"
                                    >
                                        {
                                            categories.find(
                                                c => c.id === validation.values.category
                                            )?.name || "Select Category"
                                        }
                                        <i className="mdi mdi-chevron-down" />
                                    </DropdownToggle>

                                    <DropdownMenu
                                        className="w-100"
                                        style={{
                                            maxHeight: "250px",
                                            overflowY: "auto"
                                        }}
                                    >
                                        {categories.map((c) => (
                                            <DropdownItem
                                                key={c.id}
                                                onClick={() =>
                                                    validation.setFieldValue("category", c.id)
                                                }
                                            >
                                                {c.name}
                                            </DropdownItem>
                                        ))}
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                        </Col>


                    </Row>

                    {/* Branch Permissions */}
                    {/* <Row className="mt-4">
                        <Col lg="12">
                            <div
                                className="d-flex justify-content-between align-items-center border-bottom py-2"
                                onClick={() => setIsBranchOpen(!isBranchOpen)}
                                style={{ cursor: "pointer" }}
                            >
                                <Label className="mb-0">
                                    Categories
                                </Label>

                                <div className="d-flex align-items-center gap-2">
                                    <i className={`mdi ${isBranchOpen ? "mdi-chevron-up" : "mdi-chevron-down"}`} />
                                </div>
                            </div>

                            {isBranchOpen && (
                                <div className="mt-2 row">
                                    {categories.map((b) => (
                                        <div key={b.id} className="col-md-3">
                                            <div
                                                className="d-flex align-items-center px-3 py-2 border mb-2"
                                                onClick={() => togglePermission(b.id)}
                                                style={{ cursor: "pointer", gap: "10px" }}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={isChecked(b.id)}
                                                    readOnly
                                                />
                                                <span>{b.name}</span>
                                            </div>

                                        </div>
                                    ))}
                                </div>

                            )}


                        </Col>
                    </Row> */}


                    <div className="d-flex justify-content-end gap-3 mt-4">
                        {/* <Button color="secondary" onClick={() => navigate(-1)}>
                            Cancel
                        </Button> */}
                        <Button type="submit" color="success">
                            Save
                        </Button>
                    </div>
                </Form>
            </Container>
        </div>
    );
}
