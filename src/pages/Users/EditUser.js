import { useFormik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    Button,
    Col,
    Container,
    DropdownItem,
    DropdownMenu,
    DropdownToggle,
    Form,
    FormFeedback,
    Input,
    Label,
    Row,
    UncontrolledDropdown,
} from "reactstrap";
import * as Yup from "yup";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useDispatch, useSelector } from "react-redux";
import { getActiveBranches, getBranches } from "../../store/Branch/actions";
import { getRoles } from "../../store/Roles/actions";
import { updateUser } from "../../store/actions";

export default function EditUser() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const branches = useSelector((state) => state.branch.activeBranches);
    const roles = useSelector((state) => state.role.roles);

    const [isBranchOpen, setIsBranchOpen] = useState(false);

    const location = useLocation();
    const storedValues = location.state || {};

    const initialValues = useMemo(
        () => ({
            id: "",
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
        initialValues: { ...initialValues, ...storedValues },
        validationSchema: Yup.object({
            username: Yup.string().required("Please enter name"),
            email: Yup.string().email("Invalid email").required("Please enter email"),
            password: Yup.string().required("Please enter password"),
            branchPermissions: Yup.array()
                .min(1, "Please select at least one branch")
        }),
        onSubmit: (values) => {
            dispatch(updateUser(values));
            navigate("/users");
        },
    });

    // Toggle branch permission
    const togglePermission = (branchId) => {
        const updated = [...validation.values.branchPermissions];
        const existingIndex = updated.findIndex((bp) => bp.branch_id == branchId);

        if (existingIndex !== -1) {
            // Toggle existing permission
            updated[existingIndex].can_view = !updated[existingIndex].can_view;
        } else {
            // Add new permission only if it doesn't exist
            updated.push({ branch_id: branchId, can_view: true });
        }

        // Ensure no duplicate branch_ids
        const uniqueUpdated = updated.filter(
            (bp, index, self) => index === self.findIndex((b) => b.branch_id === bp.branch_id)
        );

        validation.setFieldValue("branchPermissions", uniqueUpdated);
    };

    // Check if branch has access
    const isChecked = (branchId) => {
        validation.values.branchPermissions.some(
            (bp) => bp?.branch_id == branchId && bp.can_view
        );
    }

    return (
        <div className="page-content">
            <Container fluid>
                <Breadcrumbs title="Users" breadcrumbItem="Edit User" />

                <Form
                    onSubmit={(e) => {
                        e.preventDefault();
                        validation.handleSubmit();
                    }}
                >
                    {/* BASIC INFO */}
                    <Row>
                        <Col md="6">
                            <Label>Name</Label>
                            <Input
                                name="username"
                                placeholder="Enter Name"
                                value={validation.values.username}
                                onChange={validation.handleChange}
                                invalid={
                                    validation.touched.username &&
                                    Boolean(validation.errors.username)
                                }
                            />
                            <FormFeedback>{validation.errors.username}</FormFeedback>
                        </Col>

                        <Col md="6">
                            <Label>Email</Label>
                            <Input
                                name="email"
                                placeholder="Enter Email"
                                value={validation.values.email}
                                onChange={validation.handleChange}
                                invalid={
                                    validation.touched.email &&
                                    Boolean(validation.errors.email)
                                }
                            />
                            <FormFeedback>{validation.errors.email}</FormFeedback>
                        </Col>
                    </Row>

                    <Row className="mt-3">
                        <Col md="6">
                            <Label>Password</Label>
                            <Input
                                name="password"
                                type="password"
                                placeholder="Enter Password"
                                value={validation.values.password}
                                onChange={validation.handleChange}
                                invalid={
                                    validation.touched.password &&
                                    Boolean(validation.errors.password)
                                }
                            />
                            <FormFeedback>{validation.errors.password}</FormFeedback>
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
                                        {roles?.find(role => role?.id == validation.values.role)?.role }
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
                                <FormFeedback>{validation.errors.isActive}</FormFeedback>
                            </div>
                        </Col>
                    </Row>

                    {/* BRANCH PERMISSIONS */}
                    <Row className="mt-4">
                        <Col lg="12">
                            <div
                                className="d-flex justify-content-between align-items-center border-bottom py-2"
                                style={{ cursor: "pointer" }}
                                onClick={() => setIsBranchOpen(!isBranchOpen)}
                            >
                                <Label className="mb-0">
                                    Branch Permissions <span className="text-danger">* {validation.touched.branchPermissions &&
                                        validation.errors.branchPermissions && (
                                            <span className="text-danger small">
                                                {validation.errors.branchPermissions}
                                            </span>
                                        )}</span>
                                </Label>

                                <i
                                    className={`mdi ${isBranchOpen ? "mdi-chevron-up" : "mdi-chevron-down"
                                        }`}
                                />
                            </div>

                            {isBranchOpen && (
                                <div className="mt-2">
                                    {branches.map((b) => (
                                        <div
                                            key={b.id}
                                            style={{
                                                marginLeft: '10px',
                                                marginRight: '10px',
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                padding: "10px 12px",
                                                borderBottom: "1px solid #ddd",
                                                cursor: "pointer",
                                            }}
                                            onClick={() => {
                                                togglePermission(b.id)
                                            }}
                                        >
                                            <span className="text-capitalize">{b.name}</span>
                                            <input
                                                type="checkbox"
                                                checked={isChecked(b.id)}
                                                defaultChecked={validation.values.branchPermissions?.find(br => br?.branch_id == b?.id)?.can_view}
                                                readOnly
                                                style={{ cursor: "pointer" }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Col>
                    </Row>

                    <div className="d-flex justify-content-end gap-3 mt-4">
                        <Button
                            type="button"
                            color="secondary"
                            onClick={() => navigate(-1)}
                        >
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
