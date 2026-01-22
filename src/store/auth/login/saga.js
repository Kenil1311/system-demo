import { call, put, takeEvery, takeLatest } from "redux-saga/effects";

// Login Redux States
import { LOGIN_USER, LOGOUT_USER, SOCIAL_LOGIN } from "./actionTypes";
import { apiError, loginSuccess, logoutUserSuccess } from "./actions";

import axios from "axios";

// 👉 Your backend API URL
const API_URL = "http://195.250.30.165/demo/api/auth/login";

function* loginUser({ payload: { user, history } }) {
  try {
    const response = yield call(axios.post, API_URL, {
      phone: user.phone,
      password: user.password,
    });

    // Save user data / token in localStorage
    localStorage.setItem("authUser", JSON.stringify(response.data));

    yield put(loginSuccess(response.data));

    // Redirect to dashboard
    history("/reseller-list");

  } catch (error) {
    yield put(apiError(error.response?.data || error));
  }
}

function* logoutUser({ payload: { history } }) {
  try {
    // remove token & user
    localStorage.removeItem("authUser");
    localStorage.removeItem("layoutMode");

    yield put(logoutUserSuccess({}));

    history("/login");

  } catch (error) {
    yield put(apiError(error));
  }
}

// ❗ Social login not needed → your backend login only
function* socialLogin() {
  yield put(apiError("Social login not supported in backend."));
}

function* authSaga() {
  yield takeEvery(LOGIN_USER, loginUser);
  yield takeLatest(SOCIAL_LOGIN, socialLogin);
  yield takeEvery(LOGOUT_USER, logoutUser);
}

export default authSaga;
