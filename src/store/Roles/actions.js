import {
  GET_ROLES,
  GET_ROLES_SUCCESS,
  GET_ROLES_FAIL,
  ADD_NEW_ROLE,
  ADD_NEW_ROLE_SUCCESS,
  ADD_NEW_ROLE_FAIL,
  UPDATE_ROLE,
  UPDATE_ROLE_SUCCESS,
  UPDATE_ROLE_FAIL,
  DELETE_ROLE,
  DELETE_ROLE_SUCCESS,
  DELETE_ROLE_FAIL,
  RESET_ROLE_STATE
} from "./actionTypes";

// GET Roles
export const getRoles = (filters = {}) => ({
  type: GET_ROLES,
  payload: filters,
});

export const getRolesSuccess = (roles) => ({
  type: GET_ROLES_SUCCESS,
  payload: roles,
});

export const getRolesFail = (error) => ({
  type: GET_ROLES_FAIL,
  payload: error,
});

// ADD Role
export const addNewRole = (role) => ({
  type: ADD_NEW_ROLE,
  payload: role,
});

export const addNewRoleSuccess = (role) => ({
  type: ADD_NEW_ROLE_SUCCESS,
  payload: role,
});

export const addNewRoleFail = (error) => ({
  type: ADD_NEW_ROLE_FAIL,
  payload: error,
});

// UPDATE Role
export const updateRole = (role) => ({
  type: UPDATE_ROLE,
  payload: role,
});

export const updateRoleSuccess = (role) => ({
  type: UPDATE_ROLE_SUCCESS,
  payload: role,
});

export const updateRoleFail = (error) => ({
  type: UPDATE_ROLE_FAIL,
  payload: error,
});

// DELETE Role
export const deleteRole = (role) => ({
  type: DELETE_ROLE,
  payload: role,
});

export const deleteRoleSuccess = (role) => ({
  type: DELETE_ROLE_SUCCESS,
  payload: role,
});

export const deleteRoleFail = (error) => ({
  type: DELETE_ROLE_FAIL,
  payload: error,
});

// RESET Role State
export const resetRoleState = () => ({
  type: RESET_ROLE_STATE,
});
