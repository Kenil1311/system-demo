import {
    GET_MODULES_SUCCESS,
    GET_MODULES_FAIL,
    ADD_NEW_MODULE_SUCCESS,
    ADD_NEW_MODULE_FAIL,
    UPDATE_MODULE_SUCCESS,
    UPDATE_MODULE_FAIL,
    DELETE_MODULE_SUCCESS,
    DELETE_MODULE_FAIL,
    RESET_MODULE_STATE
} from "./actionTypes";

const INIT_STATE = {
    modules: [],
    error: {},
};

const module = (state = INIT_STATE, action) => {
    switch (action.type) {

        // GET Modules
        case GET_MODULES_SUCCESS:
            return {
                ...state,
                modules: action.payload,
            };

        case GET_MODULES_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // ADD Module
        case ADD_NEW_MODULE_SUCCESS:
            return {
                ...state,
                modules: [...state.modules, action.payload],
            };

        case ADD_NEW_MODULE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // UPDATE Module
        case UPDATE_MODULE_SUCCESS:
            return {
                ...state,
                modules: state.modules.map(module =>
                    module.id.toString() === action.payload.id.toString()
                        ? { ...module, ...action.payload }
                        : module
                ),
                isModuleUpdated: true,
            };

        case UPDATE_MODULE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // DELETE Module
        case DELETE_MODULE_SUCCESS:
            return {
                ...state,
                modules: state.modules.filter(
                    module => module.id.toString() !== action.payload.toString()
                ),
            };

        case DELETE_MODULE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // RESET Module State
        case RESET_MODULE_STATE:
            const flag = action.payload.flag;
            const value = action.payload.value;
            return {
                ...state,
                [flag]: value,
            };

        default:
            return state;
    }
};

export default module;
