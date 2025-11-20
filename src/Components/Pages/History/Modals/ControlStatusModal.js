import React from "react";
import DatePicker from "react-datepicker";
import { Tooltip as ReactTooltip } from "react-tooltip";
import SelectCountry from "react-select";
import WorldContinents from "../../../Controls/WorldContinents/WorldContinents";
import MultipleIps from "../../../Controls/MultipleIps/MultipleIps";
import { AppContext } from "../../../../AppContext";

const ControlStatusModal = ({
  modalForControlStatus,
  selectedLanguage,
  securityLevelTextColor,
  handleLevelChange,
  constSecurityLevelText,
  isDatetimeControl,
  startTime,
  expiryTime,
  handlerExpirationDaysStartTime,
  handlerExpirationDaysExpiryTime,
  dateFormatValueOriginal,
  dateFormatValueLower,
  domains,
  setDomains,
  maxReadsText,
  ChangeMaxReadsTexts,
  maxViewsPerDocumentText,
  ChangeMaxViewsPerDocumentTexts,
  responseAddress,
  setResponseAddress,
  constAllowResFlag,
  sendVerificationCodeDisable,
  handleSelectionChange,
  selectedOptions,
  filteredOptions,
  MultiValueRemove,
  steganography,
  setSteganography,
  canPrint,
  setPrint,
  voting,
  handleSetVoting,
  voteSharing,
  setVoteSharing,
  distributionList,
  setDistributionList,
  isPageLevelRestrictionChecked,
  handlePageLevelRestrictionCheck,
  handlePageLevelRestrictionEdit,
  handlerModelCancelForControlStatus,
  handlerModelConfirmForControlStatus,
  IntiateTime,
  constSecurityLevelClass,
  components,
  isPageLevelRestrictionSetting,
  isPageLevelData,
  pageLevelResRef,
  constContinents,
  constmultipleips,
  setConstMultipleIps,
  eDisclosure,
  EDisclosureResRef,
  handleEDisclosure,
  isEDisclosureChecked
}) => {
  if (!modalForControlStatus) return null;

  return (
    <div className="modalCus control-status" id="myModal">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div
            className="card-body pt-3 table-scrollbar"
            style={{
              maxHeight: "93vh",
              overflow: "auto",
              overflowX: "hidden",
              display: "block",
              paddingRight: "8px",
            }}>
            <div
              className="pb-3 justify-content-between d-flex"
              style={{ borderBottom: "2px solid #918d8d4d" }}>
              <h4
                className="modal-heading"
                htmlFor=""
                style={{ margin: "0.5%" }}>
                {selectedLanguage.LstLanguageCodes.UI_ControlStatus}
              </h4>

              <div
                className={
                  securityLevelTextColor != ""
                    ? "d-flex align-items-center " + securityLevelTextColor
                    : "d-flex align-items-center"
                }>
                <span
                  className="material-icons me-3"
                  style={{
                    color: "#356fcd",
                    fontSize: "22px",
                  }}
                  id="securityLevelTooltip"
                  data-toggle="tooltip"
                  data-html="true">
                  info
                </span>
                <div className="securityLevelTooltip search">
                  <ReactTooltip
                    className="securityLevelTooltip"
                    style={{ opacity: 1 }}
                    anchorId="securityLevelTooltip"
                    place="bottom">
                    {
                      selectedLanguage.LstLanguageCodes
                        .UI_PleaseBewareModificationAcessControl
                    }
                  </ReactTooltip>
                </div>
                <select
                  style={{
                    marginRight: "0.7rem",
                    width: "auto",
                    padding: "0.65rem 2.72rem 0.75rem 0.74rem !important",
                    border: "1px solid",
                  }}
                  className={
                    securityLevelTextColor != ""
                      ? "fw-bold form-select form-control select-border rounded h-32p " +
                      securityLevelTextColor
                      : "text-danger  fw-bold form-select form-control select-border rounded h-32p"
                  }
                  title={selectedLanguage.LstLanguageCodes.UI_AccessControl}
                  onChange={(e) => handleLevelChange(e)}
                  value={constSecurityLevelText}>
                  <option
                    className="level1"
                    value={"Track Views"}>
                    {selectedLanguage.LstLanguageCodes.UI_TrackViews}
                  </option>
                  <option
                    className="level2"
                    value={
                      "Track Readers"
                    }>
                    {selectedLanguage.LstLanguageCodes.UI_TrackReaders}
                  </option>
                  <option
                    className="text-danger"
                    value={
                      "Limit Readers"
                    }>
                    {selectedLanguage.LstLanguageCodes.UI_LimitReaders}
                  </option>
                </select>
                {/* {constSecurityLevelText}*/}
              </div>
            </div>

            <div className="row">
              <div className="col-12 col-sm-12 col-md-12 col-lg-7 res-col pt-3 pb-3">
                <div className="row">
                  <div className="col-sm-12 col-md-6 res-pr2 res-pr2px">
                    <div className="input-group res-datepicker custom-inputBorder">
                      <span
                        className="min-width58 input-group-text start-date"
                        style={{ height: "48px" }}>
                        {selectedLanguage.LstLanguageCodes.UI_Launches}
                      </span>
                      <div className="form-control h-50p clander-style border-Left">
                        {isDatetimeControl == "false" ? (
                          <DatePicker
                            selected={startTime}
                            onChange={(date) =>
                              handlerExpirationDaysStartTime(date, true)
                            }
                            onFocus={(e) => IntiateTime(e, 0)}
                            //  isClearable
                            id="dthstart1"
                            dateFormat={dateFormatValueOriginal}
                            className="textAlignment DateCalendarSend"
                            placeholderText={dateFormatValueLower}>
                            {/* <div style={{ color: "red" }}>Don't forget to check the weather!</div> */}
                          </DatePicker>
                        ) : (
                          <DatePicker
                            selected={startTime}
                            onChange={(date) =>
                              handlerExpirationDaysStartTime(date, true)
                            }
                            onFocus={(e) => IntiateTime(e, 0)}
                            showTimeSelect
                            timeCaption="Time"
                            id="dthstart"
                            //  isClearable
                            timeIntervals={1}
                            timeFormat="HH:mm"
                            dateFormat={dateFormatValueOriginal + " HH:mm"}
                            className="textAlignment DateCalendarSend"
                            placeholderText={
                              dateFormatValueLower + " --:--"
                            }>
                            {/* <div style={{ color: "red" }}>Don't forget to check the weather!</div> */}
                          </DatePicker>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-6  res-pr2 pl-6p">
                    <div className="input-group res-datepicker custom-inputBorder">
                      <span
                        className="min-width20 input-group-text"
                        style={{ height: "48px" }}>
                        {selectedLanguage.LstLanguageCodes.UI_Expires}
                      </span>
                      <div className="form-control h-50p clander-style border-Left">
                        {isDatetimeControl == "false" ? (
                          <DatePicker
                            selected={expiryTime}
                            onChange={(date) =>
                              handlerExpirationDaysExpiryTime(date, true)
                            }
                            onFocus={(e) => IntiateTime(e, 1)}
                            //  isClearable
                            id="dthexpiry1"
                            dateFormat={dateFormatValueOriginal}
                            className="textAlignment DateCalendarSend"
                            placeholderText={dateFormatValueLower}>
                            {/* <div style={{ color: "red" }}>Don't forget to check the weather!</div> */}
                          </DatePicker>
                        ) : (
                          <DatePicker
                            selected={expiryTime}
                            onChange={(date) =>
                              handlerExpirationDaysExpiryTime(date, true)
                            }
                            onFocus={(e) => IntiateTime(e, 1)}
                            showTimeSelect
                            timeCaption="Time"
                            timeIntervals={1}
                            timeFormat="HH:mm"
                            id="dthexpiry"
                            dateFormat={dateFormatValueOriginal + " HH:mm"}
                            className="textAlignment DateCalendarSend"
                            placeholderText={
                              dateFormatValueLower + " --:--"
                            }
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className={
                    "input-group field mt-3 pl-6p res-pr2 user_register pl-0p custom-inputBorder " +
                    constSecurityLevelClass
                  }>
                  <span className="input-group-text res-width h-3rem min-width28 res-min-width">
                    {selectedLanguage.LstLanguageCodes.UI_RestrictToDomains}{" "}
                  </span>
                  <input
                    type="text"
                    className="form-control h-50p border-Left"
                    placeholder={
                      selectedLanguage.LstLanguageCodes.UI_ExampleORGExample
                    }
                    id="txtRestrictDomains"
                    onChange={(e) => setDomains(e.target.value)}
                    value={domains}
                    tabIndex="30"
                  />
                </div>
                <div className="row">
                  <div className="col-12 col-sm-12 col-md-6 res-pr2 res-pr2px">
                    <div
                      className={
                        "input-group field res-pr2 user_register res-nowwrap control-height custom-inputBorder " +
                        constSecurityLevelClass
                      }>
                      <span className="input-group-text res-width h-50p min-width58 ellipsis-text"
                        title={selectedLanguage.LstLanguageCodes.UI_MaxReadsperReader}
                      >                        {
                          selectedLanguage.LstLanguageCodes
                            .UI_MaxReadsperReader
                        }{" "}
                      </span>
                      <input
                        type="text"
                        placeholder={
                          selectedLanguage.LstLanguageCodes.UI_Unlimited
                        }
                        className=" control form-control h-50p border-Left"
                        id="maxReads"
                        onChange={(e) =>
                          ChangeMaxReadsTexts(e.target.value)
                        }
                        value={maxReadsText}
                        tabIndex="35"
                      />
                    </div>
                  </div>
                  <div className="col-12 col-sm-12 col-md-6 res-pr2 pl-6p">
                    <div className="input-group field custom-inputBorder res-nowwrap control-height ">
                      <span className="input-group-text res-width h-50p min-width66">
                        {
                          selectedLanguage.LstLanguageCodes
                            .UI_MaxviewsPerDocument
                        }{" "}
                      </span>
                      <input
                        type="text"
                        placeholder={
                          selectedLanguage.LstLanguageCodes.UI_Unlimited
                        }
                        className=" control form-control h-50p border-Left"
                        id="maxViewsPerDocument"
                        onChange={(e) =>
                          ChangeMaxViewsPerDocumentTexts(e.target.value)
                        }
                        value={maxViewsPerDocumentText}
                        title={
                          maxViewsPerDocumentText === ""
                            ? selectedLanguage.LstLanguageCodes.UI_Unlimited
                            : ""
                        }
                        tabIndex="36"
                      />
                    </div>
                  </div>
                </div>
                <div className="input-group field mt-3 res-column custom-inputBorder">
                  <div
                    className="checkbox control usercheck min-width48 sendCreate-bg text-wrap"
                    style={{ padding: "0.29rem 0.8rem" }}>
                    <label className="ps-0 control checkbox-color">
                      {
                        selectedLanguage.LstLanguageCodes
                          .UI_AllowResponsesTo
                      }
                      :
                    </label>
                  </div>
                  <input
                    className="form-control h-50p border-Left"
                    name="username"
                    type="text"
                    onChange={(e) => setResponseAddress(e.target.value)}
                    value={responseAddress}
                    disabled={!constAllowResFlag}
                    tabIndex="6"
                  />
                </div>
                {/* Send Verification code */}
                <div className="input-group field mt-3 res-column reactCustome-select custom-inputBorder manage-bg">
                  <div
                    className="checkbox control usercheck min-width48 text-wrap"
                    style={{ padding: "0.29rem 0.8rem" }}>
                    <label className="ps-0 control checkbox-color">
                      {
                        selectedLanguage.LstLanguageCodes
                          .UI_SendVerificationCode
                      }
                      :
                    </label>
                  </div>
                  <SelectCountry
                    classNamePrefix="select"
                    id="select-method"
                    isDisabled={sendVerificationCodeDisable}
                    onChange={handleSelectionChange}
                    value={selectedOptions}
                    isMulti
                    name="methods"
                    options={filteredOptions}
                    isSearchable={false}
                    styles={{
                      control: (provided) => ({
                        ...provided,
                        width: "100%",
                        height: "47px",
                        minHeight: "30px",
                        borderRadius: "0",
                        borderLeft: "1px",
                        // boxShadow: '1px 5px 5px -4px rgb(195 198 203)',
                        cursor: "pointer",
                        borderLeft: "1px solid #adadad",
                      }),
                      menu: (provided) => ({
                        ...provided,
                        width: "23.7rem",
                      }),
                      option: (provided) => ({
                        ...provided,
                        padding: "7px",
                        fontSize: "16px",
                        paddingRight: "5px",
                      }),
                      multiValue: (provided) => ({
                        ...provided,
                        fontSize: "14px", // Font size for selected values
                        paddingRight: "5px",
                      }),
                      multiValueLabel: (provided) => ({
                        ...provided,
                        fontSize: "14px", // Font size for labels in selected values
                        paddingRight: "5px",
                      }),
                    }}
                    placeholder="Select a method"
                    components={{
                      ClearIndicator: (props) => (
                        <components.ClearIndicator {...props} />
                      ),
                      MultiValueRemove, // Use custom remove component
                    }}
                    noOptionsMessage={() => null}
                  />
                </div>
                <div className=" row mt-3 align-items-center res-flex">
                  <div
                    className={
                      `checkbox col-12 col-sm-12 col-md-5 user_register  +
                      ${constSecurityLevelClass} ${AppContext.ContentSecurity?"disable_sectionChailed":""}`
                    }
                    id="chkIdentifyLeakersDiv">
                    <label className="ps-1 pl-0p checkbox-color">
                      <input
                        type="checkbox"
                        id="chkIdentifyLeakers"
                        onChange={(e) => setSteganography(e.target.checked)}
                        value={steganography}
                        checked={steganography}
                      />
                      <span className="cr" tabIndex="40">
                        <i className="cr-icon material-icons">check</i>
                      </span>
                      {selectedLanguage.LstLanguageCodes.UI_IDLeakers}
                    </label>
                  </div>
                  <div className="checkbox col-12 col-sm-12 col-md-5">
                    <label className="ps-0 checkbox-color">
                      <input
                        type="checkbox"
                        onChange={(e) => setPrint(e.target.checked)}
                        value={canPrint}
                        checked={canPrint}
                      />
                      <span className="cr" tabIndex="42">
                        <i className="cr-icon material-icons">check</i>
                      </span>
                      {selectedLanguage.LstLanguageCodes.UI_CanPrint}
                    </label>
                  </div>
                </div>
                <div
                  className={
                    "row align-items-center res-flex user_register res-mt0 " +
                    constSecurityLevelClass
                  }>
                  <div className={"checkbox col-12 col-sm-12 col-md-5 "}>
                    <label className="ps-1 pl-0p checkbox-color">
                      <input
                        className="form-check-input notLevelOne "
                        type="checkbox"
                        id="voting"
                        onChange={(e) => handleSetVoting(e.target.checked)}
                        value={voting}
                        checked={voting}
                      />
                      <span className="cr" tabIndex="14">
                        <i className="cr-icon material-icons">check</i>
                      </span>
                      {selectedLanguage.LstLanguageCodes.UI_Voting}
                    </label>
                  </div>
                  <div
                    className={
                      voting == true
                        ? "checkbox col-12 col-sm-12 col-md-6 disable_sectionChailedClass "
                        : "checkbox col-12 col-sm-12 col-md-6 disable_sectionChailedClass "
                    }>
                    <label className="ps-0 checkbox-color">
                      {voteSharing && (
                        <input
                          className="form-check-input notLevelOne "
                          type="checkbox"
                          id="voteShare"
                          onChange={(e) => setVoteSharing(e.target.checked)}
                          value={voteSharing}
                          checked={voteSharing}
                        />
                      )}
                      {!voteSharing && (
                        <input
                          className="form-check-input notLevelOne "
                          type="checkbox"
                          id="voteShare"
                          onChange={(e) => setVoteSharing(e.target.checked)}
                          value={voteSharing}
                          checked={voteSharing}
                        />
                      )}
                      <span className="cr" tabIndex="15">
                        <i className="cr-icon material-icons">check</i>
                      </span>
                      {selectedLanguage.LstLanguageCodes.UI_ShareVotes}
                    </label>
                  </div>
                </div>
                <div
                  className={
                    " row align-items-center res-flex  "
                  }>
                  <div
                    className={
                      "checkbox col-12 col-sm-12 col-md-5 user_register" +
                      constSecurityLevelClass
                    }>
                    <label className="ps-1 pl-0p checkbox-color">
                      <input
                        className="form-check-input notLevelOne "
                        type="checkbox"
                        id="distribution"
                        onChange={(e) =>
                          setDistributionList(e.target.checked)
                        }
                        value={distributionList}
                        checked={distributionList}
                      />
                      <span className="cr" tabIndex="12">
                        <i className="cr-icon material-icons">check</i>
                      </span>
                      {
                        selectedLanguage.LstLanguageCodes
                          .UI_DisplayDistributionlist
                      }{" "}
                    </label>
                  </div>
                  <div
                    className={`checkbox col-sm-12 col-md-6 ${(isPageLevelRestrictionSetting == 'false' && !isPageLevelData) ? "disable_sectionChailed" : ""
                      }`}>
                    <label className="ps-0 checkbox-color">
                      <input
                        className="form-check-input notLevelOne "
                        type="checkbox"
                        id="pagelevelrestriction"
                        ref={pageLevelResRef}
                        value={isPageLevelRestrictionChecked}
                        checked={isPageLevelRestrictionChecked}
                        onChange={handlePageLevelRestrictionCheck}
                      />
                      <span className="cr" tabIndex="14">
                        <i className="cr-icon material-icons">check</i>
                      </span>
                      <span
                      //className={`toolltipModified ${position}`}
                      //onMouseEnter={handleMouseEnter}
                      >
                        {
                          selectedLanguage.LstLanguageCodes
                            .UI_Pagelevelrestrictions
                        }
                      </span>
                    </label>
                    {isPageLevelRestrictionChecked && (
                      <span
                        className={"material-icons top3"}
                        title={""}
                        style={{
                          marginLeft: "4pt",
                          fontWeight: 500,
                          cursor: "pointer",
                          fontSize: "20px",
                        }}
                        onClick={(e) =>
                          handlePageLevelRestrictionEdit(true)
                        }>
                        edit
                      </span>
                    )}
                  </div>
                </div>
                <div
                  className={
                    " row align-items-center res-flex  "
                  }>
                  <div
                    className={`checkbox col-sm-12 col-md-6 ${(eDisclosure == false) ? "disable_sectionChailed" : ""
                      }`}>
                    <label className="ps-1 pl-0p checkbox-color">
                      <input
                        className="form-check-input notLevelOne "
                        type="checkbox"
                        id="EDisclosure"
                        ref={EDisclosureResRef}
                        onChange={handleEDisclosure}
                        // onChange={(e) =>
                        //   setEDisclosure(e.target.checked)
                        // }
                        value={isEDisclosureChecked}
                        checked={isEDisclosureChecked}
                      />
                      <span className="cr" tabIndex="12">
                        <i className="cr-icon material-icons">check</i>
                      </span>
                      {
                        selectedLanguage.LstLanguageCodes
                          .UI_EDisclosure
                      }{" "}
                    </label>
                  </div>

                </div>
                <div
                  className={
                    " row align-items-center res-flex user_register " +
                    constSecurityLevelClass
                  }>
                  <div
                    className={"checkbox col-12 col-sm-12 col-md-5 "}></div>
                </div>
              </div>
              <div className="col-12 col-sm-12 col-md-12 col-lg-5 res-col border-Left pt-3">
                <div className=" p-0 ">
                  <div className="card-body ps-0 pe-1">
                    <div className="p-3 pb-0 pt-0 manage-map">
                      <div className=" mt-n1">
                        <div className="d-flex align-items-center justify-content-between">
                          <h6 className="font-1rem">
                            {
                              selectedLanguage.LstLanguageCodes
                                .UI_BannedRegions
                            }
                          </h6>
                        </div>
                        <div className="mt-40 historymap pt-3">
                          <WorldContinents
                            regions={constContinents}
                            tabValue="history"></WorldContinents>
                        </div>
                      </div>
                      <MultipleIps
                        id="multipleips"
                        type="text"
                        display="none"
                        constmultipleips={constmultipleips}
                        onChange={(constmultipleips) => {
                          setConstMultipleIps({ ...constmultipleips });
                        }}></MultipleIps>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="d-flex justify-content-center pt-3"
              style={{ borderTop: "2px solid #918d8d4d" }}>
              <button
                type="button"
                className="btn btn-danger px-4 me-1"
                data-bs-dismiss="modal"
                onClick={(e) => handlerModelCancelForControlStatus()}>
                {selectedLanguage.LstLanguageCodes.UI_Cancel}
              </button>
              <button
                type="button"
                className="btn btn-primary px-2rem ms-3"
                onClick={() => handlerModelConfirmForControlStatus(false)}>
                {selectedLanguage.LstLanguageCodes.UI_Save}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlStatusModal;
