import {
    UPDATE_USER_SUCCESS,
    UPDATE_USER_FAIL,
    DELETE_USER_SUCCESS,
    DELETE_USER_FAIL,
    RESET_USER_STATE,
    GET_USERS_SUCCESS,
    ADD_NEW_USER_SUCCESS,
    GET_USERS_FAIL,
    ADD_NEW_USER_FAIL,
} from "./actionTypes";

const INIT_STATE = {
    users: [],
    error: {},
};

const user = (state = INIT_STATE, action) => {

    switch (action.type) {

        case GET_USERS_SUCCESS:
            return {
                ...state,
                users: action.payload,
            };

        case ADD_NEW_USER_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        case ADD_NEW_USER_SUCCESS:
            return {
                ...state,
                users: [...state.users, action.payload],
            };

        case GET_USERS_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        case UPDATE_USER_SUCCESS:
            return {
                ...state,
                users: state.users.map(user =>
                    user.id.toString() === action?.payload?.id?.toString()
                        ? { ...user, ...action.payload }
                        : user
                ),
                isUserUpdated: true,
            };

        case UPDATE_USER_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        case DELETE_USER_SUCCESS:
            return {
                ...state,
                users: state.users.filter(
                    user => user.id.toString() !== action.payload.toString()
                ),
            };

        case DELETE_USER_FAIL:
            return {
                ...state,
                error: action.payload,
            };

        case RESET_USER_STATE:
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

export default user;
