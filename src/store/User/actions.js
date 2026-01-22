import {
    GET_USERS,
    GET_USERS_SUCCESS,
    GET_USERS_FAIL,
    ADD_NEW_USER,
    ADD_NEW_USER_SUCCESS,
    ADD_NEW_USER_FAIL,
    UPDATE_USER,
    UPDATE_USER_SUCCESS,
    UPDATE_USER_FAIL,
    DELETE_USER,
    DELETE_USER_SUCCESS,
    DELETE_USER_FAIL,
    RESET_USER_STATE
} from "./actionTypes";

export const getUsers = () => ({
    type: GET_USERS,
});

export const getUsersSuccess = (users) => ({
    type: GET_USERS_SUCCESS,
    payload: users,
});

export const getUsersFail = (error) => ({
    type: GET_USERS_FAIL,
    payload: error,
});

export const addNewUser = (users) => ({
    type: ADD_NEW_USER,
    payload: users,
});

export const addNewUserSuccess = (users) => ({
    type: ADD_NEW_USER_SUCCESS,
    payload: users,
});

export const addNewUserFail = (error) => ({
    type: ADD_NEW_USER_FAIL,
    payload: error,
});

export const updateUser = (users) => ({
    type: UPDATE_USER,
    payload: users,
});

export const updateUserSuccess = (users) => ({
    type: UPDATE_USER_SUCCESS,
    payload: users,
});

export const updateUserFail = (error) => ({
    type: UPDATE_USER_FAIL,
    payload: error,
});

export const deleteUser = (users) => ({
    type: DELETE_USER,
    payload: users,
});

export const deleteUserSuccess = (users) => ({
    type: DELETE_USER_SUCCESS,
    payload: users,
});

export const deleteUserFail = (error) => ({
    type: DELETE_USER_FAIL,
    payload: error,
});

export const resetUserState = () => ({
    type: RESET_USER_STATE,
});
