import {
  GET_EMPLOYES,
  GET_EMPLOYES_SUCCESS,
  GET_EMPLOYES_FAIL,
  ADD_NEW_EMPLOYE,
  ADD_NEW_EMPLOYE_SUCCESS,
  ADD_NEW_EMPLOYE_FAIL,
  UPDATE_EMPLOYE,
  UPDATE_EMPLOYE_SUCCESS,
  UPDATE_EMPLOYE_FAIL,
  DELETE_EMPLOYE,
  DELETE_EMPLOYE_SUCCESS,
  DELETE_EMPLOYE_FAIL,
  RESET_EMPLOYE_STATE
} from "./actionTypes";

// GET Employes
export const getEmployes = (filters = {}) => ({
  type: GET_EMPLOYES,
  payload: filters,
});

export const getEmployesSuccess = (employes) => ({
  type: GET_EMPLOYES_SUCCESS,
  payload: employes,
});

export const getEmployesFail = (error) => ({
  type: GET_EMPLOYES_FAIL,
  payload: error,
});

// ADD Employe
export const addNewEmploye = (employe) => ({
  type: ADD_NEW_EMPLOYE,
  payload: employe,
});

export const addNewEmployeSuccess = (employe) => ({
  type: ADD_NEW_EMPLOYE_SUCCESS,
  payload: employe,
});

export const addNewEmployeFail = (error) => ({
  type: ADD_NEW_EMPLOYE_FAIL,
  payload: error,
});

// UPDATE Employe
export const updateEmploye = (employe) => ({
  type: UPDATE_EMPLOYE,
  payload: employe,
});

export const updateEmployeSuccess = (employe) => ({
  type: UPDATE_EMPLOYE_SUCCESS,
  payload: employe,
});

export const updateEmployeFail = (error) => ({
  type: UPDATE_EMPLOYE_FAIL,
  payload: error,
});

// DELETE Employe
export const deleteEmploye = (employe) => ({
  type: DELETE_EMPLOYE,
  payload: employe,
});

export const deleteEmployeSuccess = (employe) => ({
  type: DELETE_EMPLOYE_SUCCESS,
  payload: employe,
});

export const deleteEmployeFail = (error) => ({
  type: DELETE_EMPLOYE_FAIL,
  payload: error,
});

// RESET Employe State
export const resetEmployeState = () => ({
  type: RESET_EMPLOYE_STATE,
});
