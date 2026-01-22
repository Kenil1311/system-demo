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

export default function AddUsers() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    document.title = "Add User - DEMO";

    const branches = useSelector((state) => state.branch.activeBranches);
    const roles = [
        { id: 1, role: "Admin" },
        { id: 2, role: "Manager" },
        { id: 3, role: "Owner" }
    ];

    const [isBranchOpen, setIsBranchOpen] = useState(true);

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
                <Breadcrumbs title="Users" breadcrumbItem="Add User" />

                <Form
                    onSubmit={(e) => {
                        e.preventDefault();
                        validation.handleSubmit();
                    }}
                >
                    <Row>
                        <Col md="6">
                            <div className="mb-3">
                                <Label>Name <span className="text-danger">*</span></Label>
                                <Input
                                    name="username"
                                    placeholder="Enter name"
                                    onChange={validation.handleChange}
                                    onBlur={validation.handleBlur}
                                    value={validation.values.username}
                                    invalid={validation.touched.username && !!validation.errors.username}
                                />
                                <FormFeedback>{validation.errors.username}</FormFeedback>
                            </div>
                        </Col>

                        <Col md="6">
                            <div className="mb-3">
                                <Label>Email <span className="text-danger">*</span></Label>
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder="Enter email"
                                    onChange={validation.handleChange}
                                    onBlur={validation.handleBlur}
                                    value={validation.values.email}
                                    invalid={validation.touched.email && !!validation.errors.email}
                                />
                                <FormFeedback>{validation.errors.email}</FormFeedback>
                            </div>
                        </Col>
                    </Row>

                    <Row>

                        <Col md="6">
                            <div className="mb-3">
                                <Label>Password <span className="text-danger">*</span></Label>
                                <Input
                                    name="password"
                                    type="password"
                                    placeholder="Enter password"
                                    onChange={validation.handleChange}
                                    onBlur={validation.handleBlur}
                                    value={validation.values.password}
                                    invalid={validation.touched.password && !!validation.errors.password}
                                />
                                <FormFeedback>{validation.errors.password}</FormFeedback>
                            </div>
                        </Col>

                        <Col md="6">
                            <div className="mb-3">
                                <Label>Role <span className="text-danger">*</span></Label>
                                <UncontrolledDropdown>
                                    <DropdownToggle
                                        caret
                                        tag="div"
                                        className="form-control custom-dropdown d-flex justify-content-between"
                                    >
                                        {roles?.find(role => role?.id == validation.values.role)?.role}
                                        <i className="mdi mdi-chevron-down" />
                                    </DropdownToggle>
                                    <DropdownMenu className="w-100">
                                        {roles?.map((role) => (
                                            <DropdownItem
                                                key={role.id}
                                                onClick={() =>
                                                    validation.setFieldValue("role", role.id)
                                                }
                                            >
                                                {role.role}
                                            </DropdownItem>
                                        ))}
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                        </Col>
                    </Row>

                    <Row>
                        <Col md="6">
                            <div className="mb-3">
                                <Label>Status</Label>
                                <UncontrolledDropdown className="w-100">
                                    <DropdownToggle
                                        caret
                                        className="form-control custom-dropdown text-start d-flex align-items-center justify-content-between"
                                    >
                                        <span className="flex-grow-1 text-truncate">
                                            {validation?.values?.isactive ? "Active" : "Inactive"}
                                        </span>
                                        <i className="mdi mdi-chevron-down"></i>
                                    </DropdownToggle>

                                    <DropdownMenu className="w-100 shadow-sm mt-1 border rounded">
                                        <DropdownItem
                                            className={`text-dark rounded px-2 py-1 custom-dropdown-item ${validation?.values?.isactive ? "custom-dropdown-item-active" : ""
                                                }`}
                                            onClick={() => {
                                                validation.handleChange({
                                                    target: {
                                                        name: "isactive",
                                                        value: true
                                                    }
                                                })
                                            }}
                                        >
                                            Active
                                        </DropdownItem>

                                        <DropdownItem
                                            className={`text-dark rounded px-2 py-1 custom-dropdown-item ${!validation?.values?.isactive ? "custom-dropdown-item-active" : ""
                                                }`}
                                            onClick={() => {
                                                validation.handleChange({
                                                    target: {
                                                        name: "isactive",
                                                        value: false
                                                    }
                                                })
                                            }}
                                        >
                                            Inactive
                                        </DropdownItem>
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                                <FormFeedback>{validation.errors.isactive}</FormFeedback>
                            </div>
                        </Col>
                    </Row>

                    {/* Branch Permissions */}
                    <Row className="mt-4">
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
                    </Row>


                    <div className="d-flex justify-content-end gap-3 mt-4">
                        <Button color="secondary" onClick={() => navigate(-1)}>
                            Cancel
                        </Button>
                        <Button type="submit" color="success">
                            Save
                        </Button>
                    </div>
                </Form>
            </Container>
        </div>
    );
}
