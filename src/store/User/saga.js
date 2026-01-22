import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import {
    ADD_NEW_USER,
    DELETE_USER,
    GET_USERS,
    UPDATE_USER,
} from "./actionTypes";
import {
    updateUserSuccess,
    updateUserFail,
    deleteUserSuccess,
    deleteUserFail,
    getUsersSuccess,
    getUsersFail,
    addNewUserSuccess,
    addNewUserFail,
} from "./actions";

// REST API helpers
import { get, post, put as putApi, del } from "../../helpers/api_helper";
import { toast } from 'react-toastify';

// API endpoints
const GET_USERS_API = "/auth/users";
const ADD_USER_API = "/auth";
const UPDATE_USER_API = (id) => `auth/${id}`;
const DELETE_USER_API = (id) => `auth/${id}`;

// Sagas
function* fetchUsers() {
    try {
        const response = yield call(get, GET_USERS_API);
        console.log("resppnse data", response);

        if (response?.status) {
            yield put(getUsersSuccess(response?.data));
        } else {
            yield put(getUsersFail(response?.message));
            
        }
    } catch (error) {
        yield put(getUsersFail(error?.response?.data?.message || "Failed to fetch user, Please try again later!"));
        
    }
}

function* onAddNewUser({ payload: user }) {
    try {
        const response = yield call(post, ADD_USER_API, user);

        if (response?.status) {
            console.log()
            yield put(addNewUserSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(addNewUserFail(response?.message));
            
        }
    } catch (error) {
        yield put(addNewUserFail(error?.response?.data?.message || "Failed to add user, Please try again later!"));
        
    }
}

function* onUpdateUser({ payload: user }) {
    try {
        const response = yield call(putApi, UPDATE_USER_API(user.id), user);

        if (response?.status) {
            yield put(updateUserSuccess(response?.data));
            toast.success(response?.message);
        } else {
            yield put(updateUserFail(response?.message));
            
        }
    } catch (error) {
        yield put(updateUserFail(error));
        
    }
}

function* onDeleteUser({ payload: userId }) {
    try {
        const response = yield call(del, DELETE_USER_API(userId));

        if (response.status) {
            yield put(deleteUserSuccess(userId));
            toast.success(response?.message);
        } else {
            yield put(deleteUserFail(response?.message));
            
        }
    } catch (error) {
        yield put(deleteUserFail(error));
        
    }
}

// Watchers
export function* watchFetchUsers() {
    yield takeEvery(GET_USERS, fetchUsers);
}

export function* watchOnAddNewUser() {
    yield takeEvery(ADD_NEW_USER, onAddNewUser);
}

export function* watchOnUpdateUser() {
    yield takeEvery(UPDATE_USER, onUpdateUser);
}

export function* watchOnDeleteUser() {
    yield takeEvery(DELETE_USER, onDeleteUser);
}

// Root saga
function* userSaga() {
    yield all([
        fork(watchFetchUsers),
        fork(watchOnAddNewUser),
        fork(watchOnUpdateUser),
        fork(watchOnDeleteUser),
    ]);
}

export default userSaga;
