import {
  GET_MODULES,
  GET_MODULES_SUCCESS,
  GET_MODULES_FAIL,
  ADD_NEW_MODULE,
  ADD_NEW_MODULE_SUCCESS,
  ADD_NEW_MODULE_FAIL,
  UPDATE_MODULE,
  UPDATE_MODULE_SUCCESS,
  UPDATE_MODULE_FAIL,
  DELETE_MODULE,
  DELETE_MODULE_SUCCESS,
  DELETE_MODULE_FAIL,
  RESET_MODULE_STATE
} from "./actionTypes";

// GET Modules
export const getModules = (filters = {}) => ({
  type: GET_MODULES,
  payload: filters,
});

export const getModulesSuccess = (modules) => ({
  type: GET_MODULES_SUCCESS,
  payload: modules,
});

export const getModulesFail = (error) => ({
  type: GET_MODULES_FAIL,
  payload: error,
});

// ADD Module
export const addNewModule = (module) => ({
  type: ADD_NEW_MODULE,
  payload: module,
});

export const addNewModuleSuccess = (module) => ({
  type: ADD_NEW_MODULE_SUCCESS,
  payload: module,
});

export const addNewModuleFail = (error) => ({
  type: ADD_NEW_MODULE_FAIL,
  payload: error,
});

// UPDATE Module
export const updateModule = (module) => ({
  type: UPDATE_MODULE,
  payload: module,
});

export const updateModuleSuccess = (module) => ({
  type: UPDATE_MODULE_SUCCESS,
  payload: module,
});

export const updateModuleFail = (error) => ({
  type: UPDATE_MODULE_FAIL,
  payload: error,
});

// DELETE Module
export const deleteModule = (module) => ({
  type: DELETE_MODULE,
  payload: module,
});

export const deleteModuleSuccess = (module) => ({
  type: DELETE_MODULE_SUCCESS,
  payload: module,
});

export const deleteModuleFail = (error) => ({
  type: DELETE_MODULE_FAIL,
  payload: error,
});

// RESET Module State
export const resetModuleState = () => ({
  type: RESET_MODULE_STATE,
});
