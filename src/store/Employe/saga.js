import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import {
    ADD_NEW_EMPLOYE,
    DELETE_EMPLOYE,
    GET_EMPLOYES,
    UPDATE_EMPLOYE,
} from "./actionTypes";
import {
    updateEmployeSuccess,
    updateEmployeFail,
    deleteEmployeSuccess,
    deleteEmployeFail,
    getEmployesSuccess,
    getEmployesFail,
    addNewEmployeSuccess,
    addNewEmployeFail,
} from "./actions";

// REST API helpers
import { get, post, put as putApi, del } from "../../helpers/api_helper";
import { toast } from 'react-toastify';
import qs from "qs";
import { toFormData } from "../../helpers/formDataHelper";

// API endpoints
const GET_EMPLOYES_API = "/auth";
const ADD_EMPLOYE_API = "/resellers";
const UPDATE_EMPLOYE_API = (id) => `/resellers/${id}`;
const DELETE_EMPLOYE_API = (id) => `/resellers/${id}`;

// Sagas
function* fetchEmployes({ payload: filters }) {
    try {
        const queryString = qs.stringify(filters, { arrayFormat: "comma" });
        const response = yield call(get, `${GET_EMPLOYES_API}?${queryString}`);
        
        if (response?.status) {
            
            yield put(getEmployesSuccess(response?.data));
        } else {
            yield put(getEmployesFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.log(error)
        yield put(getEmployesFail(error?.response?.data?.message || "Failed to fetch employes, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to fetch employes, Please try again later!");
    }
}

function* onAddNewEmploye({ payload: employe }) {
    try {
        console.log("Sending employe payload:", employe);

        const response = yield call(post, ADD_EMPLOYE_API, employe, {
            headers: { "Content-Type": "application/json" },
        });

        console.log("Response from backend:", response);

        if (response?.status) {
            yield put(addNewEmployeSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(addNewEmployeFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.error("Add employe error:", error?.response?.data?.message);
        yield put(
            addNewEmployeFail(
                error?.response?.data?.message ||
                "Failed to add employe, please try again later!"
            )
        );
        toast.error(
            error?.response?.data?.message ||
            "Failed to add employe, please try again later!"
        );
    }
}


function* onUpdateEmploye({ payload: employe }) {
    try {
        const response = yield call(putApi, UPDATE_EMPLOYE_API(employe?.id), employe);

        console.log(response)
        if (response?.status) {
            yield put(updateEmployeSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(updateEmployeFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.log("here", error)
        yield put(updateEmployeFail(error?.response?.data?.message || "Failed to update employe, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to update employe, Please try again later!");
    }
}

function* onDeleteEmploye({ payload: employeId }) {
    try {
        const response = yield call(del, DELETE_EMPLOYE_API(employeId));
        if (response?.status) {
            yield put(deleteEmployeSuccess(employeId));
            toast.success(response?.message);
        } else {
            yield put(deleteEmployeFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        yield put(deleteEmployeFail(error?.response?.data?.message || "Failed to delete employe, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to delete employe, Please try again later!");
    }
}

// Watchers
export function* watchFetchEmployes() {
    yield takeEvery(GET_EMPLOYES, fetchEmployes);
}

export function* watchOnAddNewEmploye() {
    yield takeEvery(ADD_NEW_EMPLOYE, onAddNewEmploye);
}

export function* watchOnUpdateEmploye() {
    yield takeEvery(UPDATE_EMPLOYE, onUpdateEmploye);
}

export function* watchOnDeleteEmploye() {
    yield takeEvery(DELETE_EMPLOYE, onDeleteEmploye);
}

// Root saga
function* employeSaga() {
    yield all([
        fork(watchFetchEmployes),
        fork(watchOnAddNewEmploye),
        fork(watchOnUpdateEmploye),
        fork(watchOnDeleteEmploye),
    ]);
}

export default employeSaga;
