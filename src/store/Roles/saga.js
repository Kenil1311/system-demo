import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import {
    ADD_NEW_ROLE,
    DELETE_ROLE,
    GET_ROLES,
    UPDATE_ROLE,
} from "./actionTypes";
import {
    updateRoleSuccess,
    updateRoleFail,
    deleteRoleSuccess,
    deleteRoleFail,
    getRolesSuccess,
    getRolesFail,
    addNewRoleSuccess,
    addNewRoleFail,
} from "./actions";

// REST API helpers
import { get, post, put as putApi, del } from "../../helpers/api_helper";
import { toast } from 'react-toastify';
import qs from "qs";
import { toFormData } from "../../helpers/formDataHelper";

// API endpoints
const GET_ROLES_API = "/role";
const ADD_ROLE_API = "/role";
const UPDATE_ROLE_API = (id) => `/role/${id}`;
const DELETE_ROLE_API = (id) => `/role/${id}`;

// Sagas
function* fetchRoles({ payload: filters }) {
    try {
        const queryString = qs.stringify(filters, { arrayFormat: "comma" });
        const response = yield call(get, `${GET_ROLES_API}?${queryString}`);
        if (response?.status) {
            yield put(getRolesSuccess(response?.data));
        } else {
            yield put(getRolesFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.log(error)
        yield put(getRolesFail(error?.response?.data?.message || "Failed to fetch roles, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to fetch roles, Please try again later!");
    }
}

function* onAddNewRole({ payload: role }) {
    try {
        console.log("Sending role payload:", role);

        const response = yield call(post, ADD_ROLE_API, role, {
            headers: { "Content-Type": "application/json" },
        });

        console.log("Response from backend:", response);

        if (response?.status) {
            yield put(addNewRoleSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(addNewRoleFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.error("Add role error:", error?.response?.data?.message);
        yield put(
            addNewRoleFail(
                error?.response?.data?.message ||
                "Failed to add role, please try again later!"
            )
        );
        toast.error(
            error?.response?.data?.message ||
            "Failed to add role, please try again later!"
        );
    }
}


function* onUpdateRole({ payload: role }) {
    try {
        const response = yield call(putApi, UPDATE_ROLE_API(role?.id), role);

        console.log(response)
        if (response?.status) {
            yield put(updateRoleSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(updateRoleFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.log("here", error)
        yield put(updateRoleFail(error?.response?.data?.message || "Failed to update role, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to update role, Please try again later!");
    }
}

function* onDeleteRole({ payload: roleId }) {
    try {
        const response = yield call(del, DELETE_ROLE_API(roleId));
        if (response?.status) {
            yield put(deleteRoleSuccess(roleId));
            toast.success(response?.message);
        } else {
            yield put(deleteRoleFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        yield put(deleteRoleFail(error?.response?.data?.message || "Failed to delete role, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to delete role, Please try again later!");
    }
}

// Watchers
export function* watchFetchRoles() {
    yield takeEvery(GET_ROLES, fetchRoles);
}

export function* watchOnAddNewRole() {
    yield takeEvery(ADD_NEW_ROLE, onAddNewRole);
}

export function* watchOnUpdateRole() {
    yield takeEvery(UPDATE_ROLE, onUpdateRole);
}

export function* watchOnDeleteRole() {
    yield takeEvery(DELETE_ROLE, onDeleteRole);
}

// Root saga
function* roleSaga() {
    yield all([
        fork(watchFetchRoles),
        fork(watchOnAddNewRole),
        fork(watchOnUpdateRole),
        fork(watchOnDeleteRole),
    ]);
}

export default roleSaga;
