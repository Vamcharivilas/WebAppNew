import "./Maintenance.css";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  languageChange,
  currentSelectedLanguage,
} from "../../../StateManagement/actions";

function Maintenance() {
    
  const selectedLanguage = useSelector(currentSelectedLanguage);
  return (
    <div className="container-login100">
      <img
        className="wave"
        src="data:image/svg+xml;base64,PCEtLSA8c3ZnIHdpZHRoPSIxMzY2IiBoZWlnaHQ9IjI2NCIgdmlld0JveD0iMCAwIDEzNjYgMjY0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPg0KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwKSI+DQo8cGF0aCBvcGFjaXR5PSIwLjIiIGQ9Ik0wIDYwLjg4MTNDMCA2MC44ODEzIDI3MC40OSAxOTAuNjg1IDQ4NS4xNyAxOTAuNjg1QzYxMy4zMSAxOTAuNjg1IDcxMC40MSAxNTMuMjg2IDczNy41IDE0MC44NjNDNzY0LjU5IDEyOC40NCA5NzEuODMgMjcuOTE0IDEwNDguNjEgMTMuMTk1QzExMjUuOSAtMS42MjQyOSAxMjAzLjgzIC0xNS45NTIyIDEzNjYgNDEuNjcwNFYyNjhIMFY2MC44ODEzWiIgZmlsbD0iI2MzMjcyZSIvPg0KPHBhdGggb3BhY2l0eT0iMC42IiBkPSJNMCAxMDMuODc1QzAgMTAzLjg3NSA0NzIgMTczLjQxOSA3OTYuMjggMTc2LjA2NkMxMTIwLjU2IDE3OC43MTMgMTM2NiAxNTYuMjA0IDEzNjYgMTU2LjIwNFYyNjMuMzE4TDAgMjY4VjEwMy44NzVaIiBmaWxsPSIjYzMyNzJlIi8+DQo8cGF0aCBvcGFjaXR5PSIwLjMzIiBkPSJNMCAxNTIuNzU1QzAgMTUyLjc1NSAyMTUuNTYgMTk3Ljc5NCAzOTIuMzUgMTkzLjE2MkM1NjkuMTQgMTg4LjUyOSA3ODQuMDUgMTUyLjc1NSA3ODQuMDUgMTUyLjc1NUM3ODQuMDUgMTUyLjc1NSAxMDAzLjU2IDk5Ljc3NDQgMTA5OC44NSA5MS44MjMzQzExOTQuMTQgODMuODcyMiAxMzY2IDkxLjgyMzMgMTM2NiA5MS44MjMzVjI2OEwwIDI2NC41MTFWMTUyLjc1NVoiIGZpbGw9IiNjMzI3MmUiLz4NCjwvZz4NCjxkZWZzPg0KPGNsaXBQYXRoIGlkPSJjbGlwMCI+DQo8cmVjdCB3aWR0aD0iMTM2NiIgaGVpZ2h0PSIyNjgiIGZpbGw9IndoaXRlIi8+DQo8L2NsaXBQYXRoPg0KPC9kZWZzPg0KPC9zdmc+IC0tPg0KDQoNCiAgICA8c3ZnIHdpZHRoPSIxMzY2IiBoZWlnaHQ9IjI2NCIgdmlld0JveD0iMCAwIDEzNjYgMjY0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPg0KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwKSI+DQo8cGF0aCBvcGFjaXR5PSIwLjA1IiBkPSJNMCA2MC44ODEzQzAgNjAuODgxMyAyNzAuNDkgMTkwLjY4NSA0ODUuMTcgMTkwLjY4NUM2MTMuMzEgMTkwLjY4NSA3MTAuNDEgMTUzLjI4NiA3MzcuNSAxNDAuODYzQzc2NC41OSAxMjguNDQgOTcxLjgzIDI3LjkxNCAxMDQ4LjYxIDEzLjE5NUMxMTI1LjkgLTEuNjI0MjkgMTIwMy44MyAtMTUuOTUyMiAxMzY2IDQxLjY3MDRWMjY4SDBWNjAuODgxM1oiIGZpbGw9IiNjMzI3MmUiLz4NCjxwYXRoIG9wYWNpdHk9IjAuMDgiIGQ9Ik0wIDEwMy44NzVDMCAxMDMuODc1IDQ3MiAxNzMuNDE5IDc5Ni4yOCAxNzYuMDY2QzExMjAuNTYgMTc4LjcxMyAxMzY2IDE1Ni4yMDQgMTM2NiAxNTYuMjA0VjI2My4zMThMMCAyNjhWMTAzLjg3NVoiIGZpbGw9IiNjMzI3MmUiLz4NCjxwYXRoIG9wYWNpdHk9IjAuMDYiIGQ9Ik0wIDE1Mi43NTVDMCAxNTIuNzU1IDIxNS41NiAxOTcuNzk0IDM5Mi4zNSAxOTMuMTYyQzU2OS4xNCAxODguNTI5IDc4NC4wNSAxNTIuNzU1IDc4NC4wNSAxNTIuNzU1Qzc4NC4wNSAxNTIuNzU1IDEwMDMuNTYgOTkuNzc0NCAxMDk4Ljg1IDkxLjgyMzNDMTE5NC4xNCA4My44NzIyIDEzNjYgOTEuODIzMyAxMzY2IDkxLjgyMzNWMjY4TDAgMjY0LjUxMVYxNTIuNzU1WiIgZmlsbD0iI2MzMjcyZSIvPg0KPC9nPg0KPGRlZnM+DQo8Y2xpcFBhdGggaWQ9ImNsaXAwIj4NCjxyZWN0IHdpZHRoPSIxMzY2IiBoZWlnaHQ9IjI2OCIgZmlsbD0id2hpdGUiLz4NCjwvY2xpcFBhdGg+DQo8L2RlZnM+DQo8L3N2Zz4NCg=="
        alt="Wave"
      ></img>

      <main className="login_wrapper my2">
        <div className="container">
          <div className="text-center mb-2">
            <img
              src="data:image/png;base64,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"
              className="logo"
              alt="logo"
            ></img>
          </div>

          <div className="row login-box-12 container-box">
            <div className="col-lg-12 col-sm-12">
              <div className="login-inner-form" style={{ paddingTop: "15px" }}>
                <h3 className="mfont-26">
                  {
                    selectedLanguage.LstLanguageCodes
                      .UI_TheRdocsApplicationisCurrently
                  }
                </h3>

                <p className="rpdFont text-center font-2rem text-nowrap1 rd-text">
                  {selectedLanguage.LstLanguageCodes.UI_Wewillbebacksoon}
                </p>

                <p className="rpdFont text-center font-2rem text-nowrap1 rd-text">
                  {" "}
                  {selectedLanguage.LstLanguageCodes.UI_ThankyouforYourPatience}
                </p>

                <div className="details pb-2">
                  <div className="form-group input-wrapper">
                    <input
                      type="email"
                      name="email"
                      className="input-text"
                      placeholder={
                        selectedLanguage.LstLanguageCodes.UI_EmailAdress
                      }
                      disabled={true}
                      style={{ backgroundColor: "aliceblue" }}
                      value=""
                    ></input>

                    <span className="fa fa-envelope input-icon text-gray"></span>
                  </div>

                  <div className="form-group input-wrapper">
                    <input
                      type="password"
                      name="email"
                      className="input-text"
                      placeholder={
                        selectedLanguage.LstLanguageCodes.UI_Password
                      }
                      disabled={true}
                      style={{ backgroundColor: "aliceblue" }}
                      value=""
                    ></input>

                    <span className="fa fa-key input-icon text-gray"></span>
                  </div>

                  <div className="checkbox clearfix d-flex align-items-center justify-content-between">
                    <div
                      className="form-check checkbox-theme justify-content-center ps-1 w-50 "
                      style={{ textAlign: "left" }}
                    >
                      <input
                        className="form-check-input"
                        type="checkbox"
                        disabled={true}
                        style={{ backgroundColor: "aliceblue" }}
                        id="rememberMe"
                        value=""
                      ></input>

                      <label className="form-check-label" for="rememberMe">
                        {selectedLanguage.LstLanguageCodes.UI_Rememberme}
                      </label>
                    </div>

                    <div className="form-check checkbox-theme w-50 ">
                      <a
                        href="#"
                        style={{
                          pointerEvents: "none",
                          display: "inline-block",
                        }}
                        className="mforgetlink"
                      >
                        {selectedLanguage.LstLanguageCodes.UI_ForgotPassword}
                      </a>
                    </div>
                  </div>

                  <div className="form-group mb-0 d-flex align-items-center justify-content-center">
                    <button
                      className="btn-md btn-theme btn-block mt-2 w-75"
                      disabled={true}
                      style={{
                        pointerEvents: "none",
                        display: "inline-block",
                        boxShadow: "rgba(180, 197, 187, 0.5) 0px 10px 20px 0px",
                        background: "rgb(180, 197, 187)",
                      }}
                    >
                      Sign in
                    </button>
                  </div>

                  <div className="or_options text-center mb-3">
                    <div className="or_text ">
                      <span className="orsignup">
                        Or
                        <a href="#" className="ms-1 mforgetlink msignup">
                          {" "}
                          {selectedLanguage.LstLanguageCodes.UI_SignUp}
                        </a>{" "}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Maintenance;
