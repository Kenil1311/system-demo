import { all, fork } from "redux-saga/effects"

//public
import AccountSaga from "./auth/register/saga"
import AuthSaga from "./auth/login/saga"
import ForgetSaga from "./auth/forgetpwd/saga"
import ProfileSaga from "./auth/profile/saga"
import LayoutSaga from "./layout/saga"
import calendarSaga from "./calendar/saga"
import chatSaga from "./chat/saga"
import invoiceSaga from "./invoices/saga"
import contactsSaga from "./contacts/saga"
//import dashboard
import dashBoardSaga from "./Dashboard/saga"
import branchSaga from "./Branch/saga"
import segmentSaga from "./Segment/saga"
import reportSaga from "./Report/saga"
import userSaga from "./User/saga"
import roleSaga from "./Roles/saga"
import pathologySaga from "./Pathology/saga"
import moduleSaga from "./Modules/saga"
import citySaga from "./City/saga"
import doctorSaga from "./Doctor/saga"
import employeSaga from "./Employe/saga"

export default function* rootSaga() {
  yield all([
    //public
    fork(AccountSaga),
    fork(AuthSaga),
    fork(ForgetSaga),
    fork(ProfileSaga),
    fork(LayoutSaga),
    fork(calendarSaga),
    fork(chatSaga),
    fork(invoiceSaga),
    fork(contactsSaga),
    fork(dashBoardSaga),
    fork(branchSaga),
    fork(segmentSaga),
    fork(reportSaga),
    fork(userSaga),
    fork(roleSaga),
    fork(pathologySaga),
    fork(moduleSaga),
    fork(citySaga),
    fork(doctorSaga),
    fork(employeSaga), 
  ])
}
