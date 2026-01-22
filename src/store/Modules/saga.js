import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import {
    ADD_NEW_MODULE,
    DELETE_MODULE,
    GET_MODULES,
    UPDATE_MODULE,
} from "./actionTypes";
import {
    updateModuleSuccess,
    updateModuleFail,
    deleteModuleSuccess,
    deleteModuleFail,
    getModulesSuccess,
    getModulesFail,
    addNewModuleSuccess,
    addNewModuleFail,
} from "./actions";

// REST API helpers
import { get, post, put as putApi, del } from "../../helpers/api_helper";
import { toast } from 'react-toastify';
import qs from "qs";
import { toFormData } from "../../helpers/formDataHelper";

// API endpoints
const GET_MODULES_API = "/module";
const ADD_MODULE_API = "/module";
const UPDATE_MODULE_API = (id) => `/module/${id}`;
const DELETE_MODULE_API = (id) => `/module/${id}`;

// Sagas
function* fetchModules({ payload: filters }) {
    try {
        const queryString = qs.stringify(filters, { arrayFormat: "comma" });
        const response = yield call(get, `${GET_MODULES_API}?${queryString}`);
        if (response?.status) {
            yield put(getModulesSuccess(response?.data));
        } else {
            yield put(getModulesFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.log(error)
        yield put(getModulesFail(error?.response?.data?.message || "Failed to fetch modules, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to fetch modules, Please try again later!");
    }
}

function* onAddNewModule({ payload: module }) {
    try {
        console.log("Sending module payload:", module);

        const response = yield call(post, ADD_MODULE_API, module, {
            headers: { "Content-Type": "application/json" },
        });

        console.log("Response from backend:", response);

        if (response?.status) {
            yield put(addNewModuleSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(addNewModuleFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.error("Add module error:", error?.response?.data?.message);
        yield put(
            addNewModuleFail(
                error?.response?.data?.message ||
                "Failed to add module, please try again later!"
            )
        );
        toast.error(
            error?.response?.data?.message ||
            "Failed to add module, please try again later!"
        );
    }
}


function* onUpdateModule({ payload: module }) {
    try {
        const response = yield call(putApi, UPDATE_MODULE_API(module?.id), module);

        console.log(response)
        if (response?.status) {
            yield put(updateModuleSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(updateModuleFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        console.log("here", error)
        yield put(updateModuleFail(error?.response?.data?.message || "Failed to update module, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to update module, Please try again later!");
    }
}

function* onDeleteModule({ payload: moduleId }) {
    try {
        const response = yield call(del, DELETE_MODULE_API(moduleId));
        if (response?.status) {
            yield put(deleteModuleSuccess(moduleId));
            toast.success(response?.message);
        } else {
            yield put(deleteModuleFail(response?.message));
            toast.error(response?.message);
        }
    } catch (error) {
        yield put(deleteModuleFail(error?.response?.data?.message || "Failed to delete module, Please try again later!"));
        toast.error(error?.response?.data?.message || "Failed to delete module, Please try again later!");
    }
}

// Watchers
export function* watchFetchModules() {
    yield takeEvery(GET_MODULES, fetchModules);
}

export function* watchOnAddNewModule() {
    yield takeEvery(ADD_NEW_MODULE, onAddNewModule);
}

export function* watchOnUpdateModule() {
    yield takeEvery(UPDATE_MODULE, onUpdateModule);
}

export function* watchOnDeleteModule() {
    yield takeEvery(DELETE_MODULE, onDeleteModule);
}

// Root saga
function* moduleSaga() {
    yield all([
        fork(watchFetchModules),
        fork(watchOnAddNewModule),
        fork(watchOnUpdateModule),
        fork(watchOnDeleteModule),
    ]);
}

export default moduleSaga;
