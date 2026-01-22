import {
    GET_ROLES_SUCCESS,
    GET_ROLES_FAIL,
    ADD_NEW_ROLE_SUCCESS,
    ADD_NEW_ROLE_FAIL,
    UPDATE_ROLE_SUCCESS,
    UPDATE_ROLE_FAIL,
    DELETE_ROLE_SUCCESS,
    DELETE_ROLE_FAIL,
    RESET_ROLE_STATE
} from "./actionTypes";

const INIT_STATE = {
    roles: [],
    error: {},
};

const role = (state = INIT_STATE, action) => {
    switch (action.type) {

        // GET Roles
        case GET_ROLES_SUCCESS:
            return {
                ...state,
                roles: action.payload,
            };

        case GET_ROLES_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // ADD Role
        case ADD_NEW_ROLE_SUCCESS:
            return {
                ...state,
                roles: [...state.roles, action.payload],
            };

        case ADD_NEW_ROLE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // UPDATE Role
        case UPDATE_ROLE_SUCCESS:
            return {
                ...state,
                roles: state.roles.map(role =>
                    role.id.toString() === action.payload.id.toString()
                        ? { ...role, ...action.payload }
                        : role
                ),
                isRoleUpdated: true,
            };

        case UPDATE_ROLE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // DELETE Role
        case DELETE_ROLE_SUCCESS:
            return {
                ...state,
                roles: state.roles.filter(
                    role => role.id.toString() !== action.payload.toString()
                ),
            };

        case DELETE_ROLE_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        // RESET Role State
        case RESET_ROLE_STATE:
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

export default role;
