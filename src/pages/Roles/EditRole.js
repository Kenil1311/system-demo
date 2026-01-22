import { useFormik } from 'formik';
import React, { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Col, Collapse, Container, DropdownItem, DropdownMenu, DropdownToggle, Form, FormFeedback, Input, Label, Row, UncontrolledDropdown } from 'reactstrap'
import * as Yup from "yup";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { isEmpty } from "lodash";
import { addNewBranch, getBranches } from '../../store/Branch/actions';
import { useDispatch, useSelector } from "react-redux";
import { addNewSegment } from '../../store/Segment/actions';
import { addNewRole, updateRole } from '../../store/Roles/actions';
import { getModules } from '../../store/Modules/actions';


export default function EditRole() {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    document.title = "Edit Role - DEMO";

    const location = useLocation();
    const storedValues = location.state || {};

    useEffect(() => {
        console.log("stored value", storedValues);

    }, []);

    const permissionsInitializedRef = useRef(false);


    const modulesList = useSelector((state) => state.module.modules);

    const [isBranchOpen, setIsBranchOpen] = useState(false);

    const [roleInitialValues, setRoleInitialValues] = useState({
        id: storedValues?.id,
        role: storedValues?.role,
        description: storedValues?.description,
        status: storedValues?.isactive ?? true,
        permissions: storedValues?.permissions || {},
    });

    // validation
    const validation = useFormik({
        enableReinitialize: true,
        initialValues: roleInitialValues,
        validationSchema: Yup.object({
            role: Yup.string().required("Role name is required"),
        }),
        onSubmit: async (values) => {
            const permissionsArray = Object.entries(values.permissions || {})
                .filter(([moduleName, perms]) => {
                    // ❌ skip empty / numeric / invalid entries
                    if (!Array.isArray(perms) || perms.length === 0) return false;

                    // ✅ module must exist
                    return modulesList.some(m => m.module_name === moduleName);
                })
                .map(([moduleName, perms]) => {
                    const module = modulesList.find(
                        (m) => m.module_name === moduleName
                    );

                    return {
                        module_id: module.id, // ✅ guaranteed
                        can_view: perms.includes("View"),
                        can_add: perms.includes("Add"),
                        can_edit: perms.includes("Edit"),
                        can_delete: perms.includes("Delete"),
                    };
                });


            const payload = {
                id: storedValues?.id,
                role: values.role,
                description: values.description || "",
                status: values.isactive ?? true,
                permissions: permissionsArray,
            };

            await dispatch(updateRole(payload));
            navigate(-1);
        },
    });

    useEffect(() => {
        if (
            storedValues?.permissions &&
            modulesList.length > 0 &&
            !permissionsInitializedRef.current
        ) {
            const formattedPermissions = {};

            modulesList.forEach((module) => {
                formattedPermissions[module.module_name] = [];
            });

            storedValues.permissions.forEach((perm) => {
                const permsArray = [];

                if (perm.View) permsArray.push("View");
                if (perm.Add) permsArray.push("Add");
                if (perm.Edit) permsArray.push("Edit");
                if (perm.Delete) permsArray.push("Delete");

                formattedPermissions[perm.module] = permsArray;
            });

            validation.setFieldValue("permissions", formattedPermissions);
            permissionsInitializedRef.current = true;
        }
    }, [storedValues, modulesList]);

    useEffect(() => {
        if (modulesList.length === 0) {
            console.log("Modules list is empty, fetching modules...");
            dispatch(getModules());
        }
    }, [modulesList.length, dispatch]);

    const isPermChecked = (moduleKey, perm) =>
        validation.values.permissions?.[moduleKey]?.includes(perm) || false;

    const togglePermission = (moduleKey, perm, checked) => {
        const currentPermissions = validation.values.permissions || {};
        const updatedPermissions = { ...currentPermissions };
        const currentPerms = updatedPermissions[moduleKey] || [];

        let viewAdded = false; // 👈 track auto-added View

        if (checked) {
            let newPerms = [...currentPerms];

            if (perm !== "View" && !newPerms.includes("View")) {
                newPerms.push("View");
                viewAdded = true; // 👈 View was auto-added
            }

            if (!newPerms.includes(perm)) {
                newPerms.push(perm);
            }

            updatedPermissions[moduleKey] = newPerms;
        } else {
            if (perm === "View") {
                delete updatedPermissions[moduleKey];
            } else {
                updatedPermissions[moduleKey] = currentPerms.filter(
                    (p) => p !== perm
                );
            }
        }

        // ---------- 🔗 CROSS MODULE RULE ----------
        // Receipts → ANY permission => Patients → View
        if (
            moduleKey === "Receipts" &&
            checked &&
            (perm === "View" || viewAdded)
        ) {
            const patientPerms = updatedPermissions["Patients"] || [];
            if (!patientPerms.includes("View")) {
                updatedPermissions["Patients"] = [...patientPerms, "View"];
            }
        }

        // Optional cleanup: if all Receipts perms removed → remove Patients View
        if (
            moduleKey === "Receipts" &&
            !checked &&
            !updatedPermissions["Receipts"]
        ) {
            updatedPermissions["Patients"] =
                (updatedPermissions["Patients"] || []).filter(p => p !== "View");
        }

        validation.setFieldValue("permissions", updatedPermissions);
    };

    return (
        <React.Fragment>
            <div className="page-content">
                <Container fluid>
                    {/* Render Breadcrumbs */}
                    <Breadcrumbs title="Roles" breadcrumbItem="Edit Role" />

                    <Row>
                        <Col lg="12">
                            <Form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    validation.handleSubmit();
                                }}
                            >
                                <Row>
                                    <Col md="6">
                                        <div className="mb-3">
                                            <Label>Role</Label>
                                            <Input
                                                name="role"
                                                type="text"
                                                placeholder="Enter Role"
                                                onChange={validation.handleChange}
                                                onBlur={validation.handleBlur}
                                                value={validation.values.role}
                                                invalid={validation.touched.role && !!validation.errors.role}
                                            />
                                            <FormFeedback>{validation.errors.role}</FormFeedback>
                                        </div>
                                    </Col>

                                    <Col md="6">
                                        <div className="mb-3">
                                            <Label>Description</Label>
                                            <Input
                                                name="description"
                                                type="text"
                                                multiple
                                                placeholder="Enter Description"
                                                onChange={validation.handleChange}
                                                onBlur={validation.handleBlur}
                                                value={validation.values.description}
                                                invalid={validation.touched.description && !!validation.errors.description}
                                            />
                                            <FormFeedback>{validation.errors.description}</FormFeedback>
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
                                                        {validation?.values?.status ? "Active" : "Inactive"}
                                                    </span>
                                                    <i className="mdi mdi-chevron-down"></i>
                                                </DropdownToggle>

                                                <DropdownMenu className="w-100 shadow-sm mt-1 border rounded">
                                                    <DropdownItem
                                                        className={`text-dark rounded px-2 py-1 custom-dropdown-item ${validation?.values?.status ? "custom-dropdown-item-active" : ""
                                                            }`}
                                                        onClick={() => validation.setFieldValue("status", true)}
                                                    >
                                                        Active
                                                    </DropdownItem>

                                                    <DropdownItem
                                                        className={`text-dark rounded px-2 py-1 custom-dropdown-item ${!validation?.values?.status ? "custom-dropdown-item-active" : ""
                                                            }`}
                                                        onClick={() => validation.setFieldValue("status", false)}
                                                    >
                                                        Inactive
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </UncontrolledDropdown>
                                            <FormFeedback>{validation.errors.status}</FormFeedback>
                                        </div>
                                    </Col>
                                </Row>



                                <Row>
                                    <Col md="12">
                                        <div className="mb-3">
                                            <Label className="fw-semibold">Module Permissions</Label>

                                            <table className="table table-bordered align-middle mt-2">
                                                <thead className="table-active">
                                                    <tr>
                                                        <th>Module</th>
                                                        <th className="text-center">View</th>
                                                        <th className="text-center">Add</th>
                                                        <th className="text-center">Edit</th>
                                                        <th className="text-center">Delete</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {modulesList
                                                        .filter(module => module.module_name !== "Branches")
                                                        .map((module) => {
                                                            const moduleKey = module.module_name;
                                                            const modulePerms =
                                                                validation.values.permissions?.[moduleKey] || [];

                                                            return (
                                                                <tr key={module.id}>
                                                                    <td className="text-capitalize">
                                                                        {module.module_name}
                                                                    </td>

                                                                    {["View", "Add", "Edit", "Delete"].map((perm) => (
                                                                        <td key={perm} className="text-center">
                                                                            <div
                                                                                onClick={() => {
                                                                                    togglePermission(moduleKey, perm, !isPermChecked(moduleKey, perm));

                                                                                }}>
                                                                                <input
                                                                                    type="checkbox"
                                                                                    checked={isPermChecked(moduleKey, perm)}
                                                                                    defaultChecked={isPermChecked(moduleKey, perm)}
                                                                                    readOnly
                                                                                    style={{ cursor: "pointer" }}
                                                                                />
                                                                            </div>
                                                                        </td>
                                                                    ))}
                                                                </tr>
                                                            );
                                                        })}
                                                </tbody>
                                            </table>
                                        </div>
                                    </Col>
                                </Row>



                                <div className="d-flex justify-content-end gap-3 mt-4">
                                    <Button type='button' color="secondary" onClick={() => navigate(-1)}>
                                        Cancel
                                    </Button>

                                    <Button type="submit" color="success">
                                        Save
                                    </Button>
                                </div>
                            </Form>
                        </Col>
                    </Row>

                </Container>
            </div>
        </React.Fragment>
    )
}
