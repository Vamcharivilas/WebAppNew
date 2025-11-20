import React, { useEffect } from "react";
import './Alerts.css';
import { useSelector, useDispatch } from "react-redux";
import {
  languageChange,
  currentSelectedLanguage,
} from "../../../StateManagement/actions";

export default function Alert(props) {
  const selectedLanguage = useSelector(currentSelectedLanguage);
  function handleClose(e)
  {
    e.target.parentElement.style.display = "none";
  }
  
  return (
    <>
      {props.alertType === "error" && (
        <div
          id="alertDanger"
          className={props.class +" alert alert-danger alert-dismissible fade show alertDanger errorborder alertZindex"}
        >
          <div className="d-flex align-items-center">
          <span className="material-icons-round me-2 erroricon"> warning </span>
            <strong className="me-2 font-18" style={{ color: "#bc272e" }}>
            {selectedLanguage.LstLanguageCodes.UI_Error}!
            </strong>
          </div>
          <p className="mb-0 dangertext"> {props.alertMsg}</p>
          <a className="btn-close ms-2 btn-closeAlert" onClick={(e) =>handleClose(e) }> </a>
        </div>
      )}
      {props.alertType === "warning" && (
        <div
          id="alertDanger"
          className={props.class + " alert alert-danger alert-dismissible fade show alertDanger dangerborder alertZindex"}
        >
          <div className="d-flex align-items-center">
            <span className="material-icons me-2 warningicon" style={{ color: "#c09853" }}>error</span>
            <strong className="me-2 font-18" style={{ color: "#c09853" }}>
            {selectedLanguage.LstLanguageCodes.UI_Warning}!
            </strong>
          </div>
          <p className="mb-0 dangertext"> {props.alertMsg}</p>
          <a className="btn-close ms-2 btn-closeAlert" onClick={(e) =>handleClose(e) }> </a>
        </div>
      )}
      {props.alertType === "sucess" && props.isfromSeetting!="true" && (
        
        <div id="alertSucess" className={props.class + " alert alert-danger alert-dismissible fade show alertSuccess alertZindex"}>
          <div className="d-flex align-items-center">
            <span className="material-icons me-2 successicon">check_circle</span>
            <strong className="me-2 font-18" style={{ color: "#3ab16d" }}>
            {selectedLanguage.LstLanguageCodes.UI_Success}!
            </strong>
          </div>
          <p className="mb-0 dangertext">
            {/* {" "} */}
            {selectedLanguage.LstLanguageCodes.UI_YouraccountHasbeen}
          </p>
          <a className="btn-close btn-closeAlert" onClick={(e) =>handleClose(e) }> </a>
        </div>
      )}
      {props.alertType === "sucess" && props.isfromSeetting=="true" && (
        
        <div id="alertSucess" className={props.class + " alert alert-danger alert-dismissible fade show alertSuccess alertZindex"}>
          <div className="d-flex align-items-center">
            <span className="material-icons me-2 successicon">check_circle</span>
            <strong className="me-2 font-18" style={{ color: "#3ab16d" }}>
            {selectedLanguage.LstLanguageCodes.UI_Success}!
            </strong>
          </div>
          <p className="mb-0 dangertext">       
            {selectedLanguage.LstLanguageCodes.UI_SettingsSavedSucessFullMsg}
          </p>
          <a className="btn-close btn-closeAlert" onClick={(e) =>handleClose(e) }> </a>
        </div>
      )}
    </>
  );
}
