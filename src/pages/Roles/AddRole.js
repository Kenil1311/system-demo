import { useFormik } from 'formik';
import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom';
import { Button, Col, Container, DropdownItem, DropdownMenu, DropdownToggle, Form, FormFeedback, Input, Label, Row, UncontrolledDropdown } from 'reactstrap'
import * as Yup from "yup";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useDispatch, useSelector } from "react-redux";
import { addNewRole } from '../../store/Roles/actions';
import { getModules } from '../../store/Modules/actions';

export default function AddRole() {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    document.title = "Add Role - DEMO ";

    const modulesList = useSelector((state) => state.module.modules);

    const buildInitialPermissions = (modules = []) => {
        const perms = {};
        modules.forEach((m) => {
            perms[m.module_name] = [];
        });
        return perms;
    };

    const initialValues = useMemo(() => {
        return {
            id: null,
            role: "",
            description: "",
            isActive: true,
            permissions: buildInitialPermissions(modulesList),
        };
    }, [modulesList]);


    // Formik validation
    const validation = useFormik({
        enableReinitialize: true,
        initialValues,
        validationSchema: Yup.object({
            role: Yup.string().required("Role name is required"),
        }),
        onSubmit: async (values) => {
            const permissionsArray = Object.entries(values.permissions).map(
                ([moduleName, perms]) => {
                    const module = modulesList.find((m) => m.module_name === moduleName);
                    return {
                        module_id: module?.id,
                        can_view: perms.includes("View"),
                        can_add: perms.includes("Add"),
                        can_edit: perms.includes("Edit"),
                        can_delete: perms.includes("Delete"),
                    };
                }
            );

            const payload = {
                role: values.role,
                description: values.description || "",
                status: values.isActive, // ✅ send the correct field
                permissions: permissionsArray,
            };

            await dispatch(addNewRole(payload));
            navigate(-1);
        }
    });

    // Fetch modules if not loaded
    useEffect(() => {
        if (modulesList.length === 0) {
            dispatch(getModules());
        }
    }, [modulesList.length, dispatch]);


    const isPermChecked = (moduleKey, perm) =>
        validation.values.permissions?.[moduleKey]?.includes(perm) || false;

    const togglePermission = (moduleKey, perm, checked) => {
        const updatedPermissions = { ...validation.values.permissions };
        const currentPerms = updatedPermissions[moduleKey] ?? [];

        let newPerms = [...currentPerms];
        let viewAdded = false; // 👈 TRACK AUTO VIEW ADD

        // ---------- NORMAL MODULE LOGIC ----------
        if (checked) {
            if (perm !== "View" && !newPerms.includes("View")) {
                newPerms.push("View");
                viewAdded = true; // 👈 View was auto-added
            }
            if (!newPerms.includes(perm)) {
                newPerms.push(perm);
            }
        } else {
            if (perm === "View") {
                newPerms = [];
            } else {
                newPerms = newPerms.filter(p => p !== perm);
            }
        }

        updatedPermissions[moduleKey] = newPerms;

        // ---------- 🔗 CROSS MODULE RULE ----------
        // Receipts → ANY permission => Patients → View
        if (
            moduleKey === "Receipts" &&
            (perm === "View" || viewAdded) &&
            checked
        ) {
            const patientPerms = updatedPermissions["Patients"] ?? [];
            if (!patientPerms.includes("View")) {
                updatedPermissions["Patients"] = [...patientPerms, "View"];
            }
        }

        // Optional cleanup when all Receipts perms removed
        if (
            moduleKey === "Receipts" &&
            !checked &&
            updatedPermissions["Receipts"].length === 0
        ) {
            updatedPermissions["Patients"] =
                (updatedPermissions["Patients"] ?? []).filter(p => p !== "View");
        }

        validation.setFieldValue("permissions", updatedPermissions);
    };



    useEffect(() => {
        console.log("Permissions:", validation.values.permissions);
    }, [validation.values.permissions]);



    return (
        <React.Fragment>
            <div className="page-content">
                <Container fluid>
                    <Breadcrumbs title="Roles" breadcrumbItem="Add Role" />

                    <Row>
                        <Col lg="12">
                            <Form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    validation.handleSubmit();
                                }}
                            >
                                {/* Role & Description */}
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

                                {/* Status */}
                                <Row>
                                    <Col md="6">
                                        <div className="mb-3">
                                            <Label>Status</Label>
                                            <UncontrolledDropdown className="w-100">
                                                <DropdownToggle
                                                    caret
                                                    className="form-control custom-dropdown text-start d-flex align-items-center justify-content-between"
                                                >
                                                    {validation.values.isActive ? "Active" : "Inactive"}
                                                </DropdownToggle>
                                                <DropdownMenu className="w-100 shadow-sm mt-1 border rounded">
                                                    <DropdownItem
                                                        onClick={() => validation.setFieldValue("isActive", true)}
                                                        className={`text-dark px-2 py-1 ${validation.values.isActive ? "custom-dropdown-item-active" : ""}`}
                                                    >
                                                        Active
                                                    </DropdownItem>
                                                    <DropdownItem
                                                        onClick={() => validation.setFieldValue("isActive", false)}
                                                        className={`text-dark px-2 py-1 ${!validation.values.isActive ? "custom-dropdown-item-active" : ""}`}
                                                    >
                                                        Inactive
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </UncontrolledDropdown>
                                        </div>
                                    </Col>
                                </Row>

                                {/* Module Permissions */}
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

                                                            return (
                                                                <tr key={module.id}>
                                                                    <td className="text-capitalize">{module.module_name}</td>

                                                                    {["View", "Add", "Edit", "Delete"].map((perm) => (
                                                                        <td key={perm} className="text-center">
                                                                            <div
                                                                                onClick={() =>
                                                                                    togglePermission(
                                                                                        moduleKey,
                                                                                        perm,
                                                                                        !isPermChecked(moduleKey, perm)
                                                                                    )
                                                                                }
                                                                                style={{ cursor: "pointer" }}
                                                                                className="d-flex justify-content-center"
                                                                            >
                                                                                <input
                                                                                    type="checkbox"
                                                                                    checked={isPermChecked(moduleKey, perm)}
                                                                                    readOnly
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

                                {/* Buttons */}
                                <div className="d-flex justify-content-end gap-3 mt-4">
                                    <Button type='button' color="secondary" onClick={() => navigate(-1)}>Cancel</Button>
                                    <Button type="submit" color="success">Save</Button>
                                </div>
                            </Form>
                        </Col>
                    </Row>
                </Container>
            </div>
        </React.Fragment>
    );
}
