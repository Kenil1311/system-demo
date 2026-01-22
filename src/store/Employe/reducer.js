import {
    GET_EMPLOYES_SUCCESS,
    GET_EMPLOYES_FAIL,
    ADD_NEW_EMPLOYE_SUCCESS,
    ADD_NEW_EMPLOYE_FAIL,
    UPDATE_EMPLOYE_SUCCESS,
    UPDATE_EMPLOYE_FAIL,
    DELETE_EMPLOYE_SUCCESS,
    DELETE_EMPLOYE_FAIL,
    RESET_EMPLOYE_STATE
} from "./actionTypes";

const INIT_STATE = {
    employes: [],
    error: {},
};

const employe = (state = INIT_STATE, action) => {
    switch (action.type) {

        // GET Employes
        case GET_EMPLOYES_SUCCESS:
            return {
                ...state,
                employes: action.payload,
            };

        case GET_EMPLOYES_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // ADD Employe
        case ADD_NEW_EMPLOYE_SUCCESS:
            return {
                ...state,
                employes: [action.payload, ...state.employes],
            };

        case ADD_NEW_EMPLOYE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // UPDATE Employe
        case UPDATE_EMPLOYE_SUCCESS:
            return {
                ...state,
                employes: state.employes.map(employe =>
                    employe.id.toString() === action.payload.id.toString()
                        ? { ...employe, ...action.payload }
                        : employe
                ),
                isEmployeUpdated: true,
            };

        case UPDATE_EMPLOYE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // DELETE Employe
        case DELETE_EMPLOYE_SUCCESS:
            return {
                ...state,
                employes: state.employes.filter(
                    employe => employe.id.toString() !== action.payload.toString()
                ),
            };

        case DELETE_EMPLOYE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // RESET Employe State
        case RESET_EMPLOYE_STATE:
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

export default employe;
