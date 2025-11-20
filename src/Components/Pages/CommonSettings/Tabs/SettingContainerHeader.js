import SettingsContainer from "./SettingsContainer";
import { useSelector, useDispatch } from "react-redux";
import {
  currentSelectedLanguage,
  setSearchedUserName,
  validateInput,
} from "../../../../StateManagement/actions";
import SearchBar from "./SearchBar";
import AdminTabContainer from "./AdminTabs/AdminTabContainer";
import {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useNavigate } from "react-router-dom";
import APIRequest from "../../../../Services/commonAPIConsumer";
import WarnUnSaveChangesPopUp from "../../../Shared/UnSaveChangesWarnPopUp/WarnUnSaveChangesPopUp";
import Alert from "../../../Controls/Alerts/Alerts";
import LoadingSpinner from "../../../Controls/Spinner/LoadingSpinner";
import useValidateSettings from "../hooks/useValidateSettings";

const tabMap = {
  Personal: "personalTab",
  Company: "companyTab",
  Admin: "AdminTab",
};

const SettingContainerHeader = forwardRef(
  ({ tabMenuText, getActiveTabSettings, collapseAside, isTabClickSearch = false,searchedInputData }, ref) => {
    const selectedLanguage = useSelector(currentSelectedLanguage);
    const settingFor = useSelector((state) => state.settings.settingFor);
    const UserName = useSelector((state) => state.settings.searchedUser);
    const CompanyName = useSelector((state) => state.settings.searchedCompany);
    const settings = useSelector((state) => state.settings);
    const validInput = useSelector(state=>state.settings.inValidInputs);
    const excludeControls = useSelector((state) => state.settings.excludeControls);
    const { validateSettings } = useValidateSettings();

    const dispatch = useDispatch();
    const configLevel = useRef("");

    const Key = tabMap[settingFor === "User" ? "Personal" : settingFor];
    const settingConfigLevel = settings[Key]?.settingsData[0]?.configLevel;

    const userRole = localStorage.getItem("UserRole");
    const [modalIsOpen, setmodalIsOpen] = useState(false);
    const history = useNavigate();
    const [openLoader, setOpenLoader] = useState(false);
    const [alertMsg, setAlertMsg] = useState("");
    const [alertType, setAlertType] = useState("");
    //const [onSearch, setOnSearch] = useState();
    const searchedUserName = useRef(UserName);
    const CompanyNameSearch = useRef(CompanyName);

    const apiCallRequired = useRef(false);
    const [populateCompany,setPopulateCompany]=useState({searchText:"",companyName:""});

    let className = "";
    if (settingFor === "Company") {
      className =
        `mb-3 tab-heading d-flex align-items-center justify-content-between mt-72 ${collapseAside}`;
    } else if (settingFor === "User") {
      className =
        "d-flex align-items-center justify-content-between comonheader-bg";
    }

    useEffect(() => {
      configLevel.current = "";
      if(userRole==="RDocsSupportAdmin" && settingFor==="Company" && CompanyName){
        setPopulateCompany({searchText:"",companyName:CompanyName});
        return;
      }
      setPopulateCompany({searchText:"",companyName:""});
      searchedUserName.current = "";
      CompanyNameSearch.current = "";
      dispatch(setSearchedUserName({ searchText: "", companyName: "" }));
    }, [settingFor]);

    useEffect(() => {
      setTimeout(() => {
        setAlertMsg("");
        setAlertType("");
      }, 5000);
    }, [alertType]);



    const showConfirmationPopup = () => {
      try {
        console.log(validInput);
        if(validInput.ip){
          dispatch(validateInput({value : !validInput.ip}))
          return;
        }
        const result = validateSettings();
        if (result !== true) {
          setAlertMsg(result.message);
          setAlertType(result.type);
          return;
        }
        const tabKey =
          tabMap[
          settings.settingFor === "User" ? "Personal" : settings.settingFor
          ];
        let commonSettings = [];
        let l1Settings = [];
        let l2Settings = [];
        let l3Settings = [];
        let cipherTextSettings = [];
        let floatingTextSettings = [];
        if (settings[tabKey]?.selectedTab === "DirectSendDefaults") {
          commonSettings = settings[tabKey]?.settingsData.find(
            (s) => s.settingFor === settings.defaultSetting
          ).commonSettings;
          l1Settings = settings[tabKey]?.settingsData.find(
            (s) => s.settingFor === settings.defaultSetting
          ).l1;
          l2Settings = settings[tabKey]?.settingsData.find(
            (s) => s.settingFor === settings.defaultSetting
          ).l2;
          l3Settings = settings[tabKey]?.settingsData.find(
            (s) => s.settingFor === settings.defaultSetting
          ).l3;
        }else if(settings[tabKey]?.selectedTab === "ContentSecurity"){
          commonSettings = settings[tabKey]?.settingsData[0]?.commonContentSecuritySetting;
          cipherTextSettings = settings[tabKey]?.settingsData[0]?.cipherText;
          floatingTextSettings = settings[tabKey]?.settingsData[0]?.floatingText;
        }
         else {
          commonSettings = settings[tabKey]?.settingsData;
        }
        const settingsChanged = commonSettings.find(
          (setting) => setting?.isDataChanged
        );
        const l1SettingsChanged = l1Settings.find(
          (setting) => setting?.isDataChanged
        );
        const l2SettingsChanged = l2Settings.find(
          (setting) => setting?.isDataChanged
        );
        const l3SettingsChanged = l3Settings.find(
          (setting) => setting?.isDataChanged
        );
        const cipherTextSettingsChanged = cipherTextSettings.find(
          (setting) => setting?.isDataChanged
        );
        const floatingTextSettingsChanged = floatingTextSettings.find(
          (setting) => setting?.isDataChanged
        );
        apiCallRequired.current=(settingsChanged || l1SettingsChanged || l2SettingsChanged || l3SettingsChanged||cipherTextSettingsChanged||floatingTextSettingsChanged);
        setmodalIsOpen(true);
      } catch (error) {
        console.log(error);
      }
    };

    const handlerModelCancel = () => {
      setmodalIsOpen(false);
    };


    function customUpdateCommonSettingsData(commonSettings){
      let ManageKeyValue="";
      const LandingPage = commonSettings.find(s=>s.type==="LandingPage");
      const ManageItem = commonSettings.find(s=>s.type==="LandingPage_ManageItem");
      if(LandingPage?.isDataChanged||ManageItem?.isDataChanged){
        if(LandingPage?.keyValue.includes("Manage")){
          ManageKeyValue = `${LandingPage?.keyValue.split('_')[0]}_${ManageItem?.keyValue}`;
          commonSettings=commonSettings.map(s=>{
            if(s.type==="LandingPage"){
              return {
                ...s,
                keyValue: ManageKeyValue,
                isDataChanged: ManageItem?.isDataChanged ||s?.isDataChanged,
              };
            }
            return s;
          }).filter(s=>s.type!=="LandingPage_ManageItem");
        }
      }
      
      const EDisclosure = commonSettings.find(s=>s.type === "EDisclosure");
      if(EDisclosure?.isDataChanged){
        commonSettings=commonSettings.map(s=>{
          if(s.type === "TermsOfService"){
            return {
              ...s,
              overrideUserSetting: EDisclosure?.overrideUserSetting,
              lockSetting: EDisclosure?.lockSetting,
              isDataChanged: EDisclosure?.isDataChanged,
            };
          }
          return s;
        });
      }

     
      commonSettings=commonSettings.map(s=>{
        if(s.type === "MaxPagesPerRPD" || s.type === "ImageResolution"){
          return {
            ...s,
            isDataChanged: s.keyValue !== s.prevValue,
          };
        }
        return s;
      });

      if (excludeControls?.length > 0) {
        const filteredExcludeControls = excludeControls.filter(
          type => type !== "MaxPagesPerRPD" && type !== "ImageResolution"
        );
        commonSettings = commonSettings.filter(s => !filteredExcludeControls.includes(s.type));
      }

      
      

      return commonSettings;
    }

    const SubmitChangedData = async (isApiCallRequired) => {
      apiCallRequired.current=isApiCallRequired;
      if(!apiCallRequired.current){
        setmodalIsOpen(false);
        setAlertType("sucess");
        return;
      }
      setOpenLoader(true);
      const tabKey =
        tabMap[
        settings.settingFor === "User" ? "Personal" : settings.settingFor
        ];
      const isDirectSend =
        settings[tabKey]?.selectedTab === "DirectSendDefaults";
      const isContentSecurity =
        settings[tabKey]?.selectedTab === "ContentSecurity";
      let commonSettings = [];
      let l1Settings = [];
      let l2Settings = [];
      let l3Settings = [];
      let cipherTextSettings = [];
      let floatingTextSettings = [];
      let commonSettingsChanged = [];
      let l1SettingsChanged = [];
      let l2SettingsChanged = [];
      let l3SettingsChanged = [];
      let cipherTextSettingsChanged = [];
      let floatingTextSettingsChanged = [];
      let config = "";
      if (settings[tabKey]?.selectedTab === "DirectSendDefaults") {
        config = settings[tabKey]?.settingsData.find(
          (s) => s.settingFor === settings.defaultSetting
        ).configLevel;
        commonSettings = settings[tabKey]?.settingsData.find(
          (s) => s.settingFor === settings.defaultSetting
        ).commonSettings;
        l1Settings = settings[tabKey]?.settingsData.find(
          (s) => s.settingFor === settings.defaultSetting
        ).l1;
        l2Settings = settings[tabKey]?.settingsData.find(
          (s) => s.settingFor === settings.defaultSetting
        ).l2;
        l3Settings = settings[tabKey]?.settingsData.find(
          (s) => s.settingFor === settings.defaultSetting
        ).l3;
      } 
      else if(isContentSecurity){
        commonSettings = settings[tabKey]?.settingsData[0]?.commonContentSecuritySetting;
        cipherTextSettings = settings[tabKey]?.settingsData[0]?.cipherText;
        floatingTextSettings = settings[tabKey]?.settingsData[0]?.floatingText;
      }else {
        commonSettings = settings[tabKey]?.settingsData;
      }

      commonSettings=customUpdateCommonSettingsData(commonSettings);


      commonSettingsChanged = commonSettings
        .filter((setting) => setting.isDataChanged)
        .map((setting) => ({
          type: setting.type,
          keyvalue: setting.keyValue,
          keyCollection: setting.keyCollection || [],
          [isDirectSend || isContentSecurity ? "isOverride" : "overrideUserSetting"]:
            setting[isDirectSend || isContentSecurity ? "isOverride" : "overrideUserSetting"],
          [isDirectSend || isContentSecurity ? "isLock" : "lockSetting"]:
            setting[isDirectSend || isContentSecurity ? "isLock" : "lockSetting"],
        }));
      if (isDirectSend) {
        l1SettingsChanged = l1Settings
          .filter((setting) => setting.isDataChanged)
          .map((setting) => ({
            type: setting.type,
            keyvalue: setting.keyValue,
            keyCollection: setting.keyCollection,
            isOverride: setting.isOverride,
            isLock: setting.isLock,
          }));
        l2SettingsChanged = l2Settings
          .filter((setting) => setting.isDataChanged)
          .map((setting) => ({
            type: setting.type,
            keyvalue: setting.keyValue,
            keyCollection: setting.keyCollection,
            isOverride: setting.isOverride,
            isLock: setting.isLock,
          }));
        l3SettingsChanged = l3Settings
          .filter((setting) => setting.isDataChanged)
          .map((setting) => ({
            type: setting.type,
            keyvalue: setting.keyValue,
            keyCollection: setting.keyCollection,
            isOverride: setting.isOverride,
            isLock: setting.isLock,
          }));
      }
      if(isContentSecurity){
        cipherTextSettingsChanged = cipherTextSettings
          .filter((setting) => setting.isDataChanged)
          .map((setting) => ({
            type: setting.type,
            keyvalue: setting.keyValue,
            keyCollection: setting.keyCollection,
            isOverride: setting.isOverride,
            isLock: setting.isLock,
          }));
        floatingTextSettingsChanged = floatingTextSettings
          .filter((setting) => setting.isDataChanged)
          .map((setting) => ({
            type: setting.type,
            keyvalue: setting.keyValue,
            keyCollection: setting.keyCollection,
            isOverride: setting.isOverride,
            isLock: setting.isLock,
          }));
      }
      if (isDirectSend || isContentSecurity) {
        let apiSettingsStr = {};
        if(isDirectSend){
          apiSettingsStr = {
              SettingFor: settings.defaultSetting,
              SettingsForType: UserName  !== "" ? 'User' : settingFor === "Admin" ? "Company" : settingFor,
              CompanyReferenceKey: settings[tabKey].settingsData.find(
                (s) => s.settingFor === settings.defaultSetting
            ).companyReferenceKey,
            SettingId: settings[tabKey].settingsData.find(
              (s) => s.settingFor === settings.defaultSetting
            ).id,
            Bowserlaguage: localStorage.getItem("language"),
            LoginUsername: localStorage.getItem("UserName"),
            UserEmail: settings[tabKey].settingsData.find(
              (s) => s.settingFor === settings.defaultSetting
            ).userEmail,
            CommonSettings: [...commonSettingsChanged],
            L1: [...l1SettingsChanged],
            L2: [...l2SettingsChanged],
            L3: [...l3SettingsChanged],
            Companyname: (userRole!=="RDocsSupportAdmin") ? localStorage.getItem("Companyname") : CompanyNameSearch.current,
            Role: userRole,
          };
        }else if(isContentSecurity){
          apiSettingsStr = {
            SettingsForType: UserName  !== "" ? 'User' : settingFor === "Admin" ? "Company" : settingFor,
            CompanyReferenceKey: settings[tabKey].settingsData[0].companyReferenceKey,
            SettingId: settings[tabKey].settingsData[0].id,
            Bowserlaguage: localStorage.getItem("language"),
            LoginUsername: localStorage.getItem("UserName"),
            UserEmail: settings[tabKey].settingsData[0].userEmail,
            CommonContentSecuritySetting: [...commonSettingsChanged],
            CipherText: [...cipherTextSettingsChanged],
            FloatingText: [...floatingTextSettingsChanged],
            Companyname: (userRole!=="RDocsSupportAdmin") ? localStorage.getItem("Companyname") : CompanyNameSearch.current,
            Role: userRole,
          };
        }
        const jsonData = JSON.stringify(apiSettingsStr);
        let response;
        if(isDirectSend){
        response = await APIRequest.POSTSaveSettings(
          jsonData,
          `${process.env.REACT_APP_API + "/docs/SaveSettingGateway"}`
        );
        }else if(isContentSecurity){
          response = await APIRequest.POSTSaveSettings(
            jsonData,
            `${process.env.REACT_APP_API + "/docs/SaveContentSecuritySettings"}`
          );
        }
        setOpenLoader(false);
        setmodalIsOpen(false);
        apiCallRequired.current=false;
        if (response === "Server maintenance") {
          history("/maintenance");
          return;
        } else if (
          response.errorMessage !== undefined &&
          response.errorMessage != ""
        ) {
          setAlertMsg(response.errorMessage);
          setAlertType("warning");
          return;
        } else if (response.statusText === "Inserted") {
          await getActiveTabSettings(tabMenuText, searchedUserName.current,CompanyNameSearch.current);
          setAlertType("sucess");
          return;
        }
      } 
      let apiSettingsStr = {
        SettingsForType: configLevel.current === "User" ? "User" : settingFor,
        SettingDetails: commonSettingsChanged,
        bowserlaguage: localStorage.getItem("language"),
        userEmail: (settingFor!=="User") ? searchedUserName.current : localStorage.getItem("UserName"),
        role: userRole,
        companyname: (userRole!=="RDocsSupportAdmin") ? localStorage.getItem("Companyname") : CompanyNameSearch.current,
        loginUsername: localStorage.getItem("UserName"),
      };
      var response = await APIRequest.POSTSaveSettings(
        JSON.stringify(apiSettingsStr),
        `${process.env.REACT_APP_API + process.env.REACT_APP_API_SaveSettings
        }`
      );
      setOpenLoader(false);
      setmodalIsOpen(false);
      apiCallRequired.current=false;
      if (response && response === "Server maintenance") {
        history("/maintenance");
        return;
      } else if (response && response !== "Failed to fetch") {
        if (
          response.errorMessage == undefined ||
          response.errorMessage == ""
        ) {
          getActiveTabSettings(tabMenuText, searchedUserName.current,CompanyNameSearch.current);
          setAlertType("sucess");
          return;
        } else {
          setAlertMsg(response.errorMessage);
          setAlertType("warning");
          return;
        }
      } else {
        setAlertMsg(
          selectedLanguage.LstLanguageCodes.UI_FailedtoSaveSetting + "."
        );
        setAlertType("warning");
        return;
      }
      
    };

    const onSearchHandler = (searchText, companyName,defaultTab) => {
      if(userRole==="RDocsCustomerAdmin" && searchText===""){
        setAlertMsg(selectedLanguage.LstLanguageCodes.UI_EnterEmailAddress);
        setAlertType("warning");
        return;
      }else if(userRole==="RDocsSupportAdmin" && (searchText==="" && companyName==="")){
        setAlertMsg(selectedLanguage.LstLanguageCodes.UI_validateCompanyOrUser);
        setAlertType("warning");
        return;
      }
      
      //setOnSearch(true);
      searchedUserName.current = searchText;
      CompanyNameSearch.current = companyName;
      if (searchText) {
        configLevel.current = "User";
      } else {
        configLevel.current = "";
      }
      dispatch(setSearchedUserName({ searchText, companyName }));
      getActiveTabSettings(
        settings[Key]?.selectedTab||tabMenuText||defaultTab,
        searchedUserName.current,
        (userRole==="RDocsCustomerAdmin") ? localStorage.getItem('Companyname') : CompanyNameSearch.current
      );
    };

    const onResetHandler = () => {
      //setOnSearch(false);
      searchedUserName.current = "";
      CompanyNameSearch.current = "";
      configLevel.current = "";
      dispatch(setSearchedUserName({ searchText: "", companyName: "" }));
      getActiveTabSettings(tabMenuText, "", "");
    };

    useImperativeHandle(ref, () => ({
      showConfirmationPopup,
      handlerModelCancel,
      SubmitChangedData,
    }));

    let activeClass = "";
    if (userRole === "RDocsSupportAdmin" && isTabClickSearch) {
      configLevel.current = UserName !== "" ? "User" : "";
      activeClass = "active show";
    } else if (userRole === "RDocsCustomerAdmin") {
      configLevel.current = UserName !== "" ? "User" : "";
      activeClass = "active show";
    } else if (userRole === "RDocsUser") {
      activeClass = "active show";
    } else {
      activeClass = "";
    }

    return (
      <>
        {openLoader ? <LoadingSpinner /> : null}
        <Alert
          alertType={alertType}
          alertMsg={alertMsg}
          className="alerthist"
          isfromSeetting="true"></Alert>
        <div
          className={`tabright-content${settingFor === "User" ? "2" : settingFor === "Admin" ? "3" : ""
            } p-0 ${collapseAside}`}>
          <div className="tab-content" id="v-tabs-tabContent">
            {settingFor === "Company" && (
              <SearchBar
                onSearch={onSearchHandler}
                onReset={onResetHandler}
                //onSearchInputChange={setOnSearch}
                collapseAside={collapseAside}
                populateCompany={populateCompany}
              />
            )}
            {settingFor === "User" && (
              <div className="mb-3 comontab-heading mt-50">
                <div className={className}>
                  <h6 className=" font-16 font-w600 ps-3 ">
                    {
                      selectedLanguage.LstLanguageCodes
                        .UI_viewingPersonalsettings
                    }
                  </h6>
                  {tabMenuText !== "Profile" && (
                    <button
                      type="button"
                      className="btn sendsubmit px-2rem me-1"
                      onClick={showConfirmationPopup}>
                      {selectedLanguage.LstLanguageCodes.UI_Save}
                    </button>
                  )}
                </div>
              </div>
            )}
            {settingFor === "Company" &&
              (userRole === "RDocsSupportAdmin" ||
                userRole === "RDocsCustomerAdmin") && (
                <div className={className}>
                  {isTabClickSearch && (
                    <>
                      <h6 className=" font-16 font-w600 ps-3 ">
                        {
                          selectedLanguage.LstLanguageCodes
                            .UI_viewingCompanysettings
                        }{" "}
                        {settingConfigLevel === "User" 
                          ? searchedInputData.userEmail
                          : searchedInputData.companyName 
                          }
                      </h6>
                      <button
                        type="button"
                        className="btn sendsubmit px-2rem me-1"
                        onClick={showConfirmationPopup}>
                        {selectedLanguage.LstLanguageCodes.UI_Save}
                      </button>
                    </>
                  )}
                  {!isTabClickSearch && userRole === "RDocsSupportAdmin" && (
                    <>
                      <h6 className=" font-16 font-w600 ps-3 ">
                        {
                          selectedLanguage.LstLanguageCodes
                            .UI_SearchCompanyOrUser
                        }
                      </h6>
                    </>
                  )}
                  {!isTabClickSearch && userRole === "RDocsCustomerAdmin" && (
                    <>
                      <>
                        <h6 className=" font-16 font-w600 ps-3 ">
                          {
                            selectedLanguage.LstLanguageCodes
                              .UI_viewingCompanysettings
                          }{" "}
                          {settingConfigLevel === "User" 
                            ? searchedInputData.userEmail
                            : localStorage.getItem("Companyname")}
                        </h6>
                        <button
                          type="button"
                          className="btn sendsubmit px-2rem me-1"
                          onClick={showConfirmationPopup}>
                          {selectedLanguage.LstLanguageCodes.UI_Save}
                        </button>
                      </>
                    </>
                  )}
                </div>
              )}
            {settingFor === "Admin" && <AdminTabContainer />}
            {settingFor !== "Admin" && (
              <div
                className={`tab-pane fade rounded p-2 ${activeClass}`}
                id={`v-tabs`}
                role="tabpanel"
                aria-labelledby={`v-tabs`}>
                {tabMenuText !== "Profile" && (
                  <div
                    className={`mb-2 row align-items-center mt-5r tabsborder  ${settingFor === "User"
                        ? "fixed-positonPersonal"
                        : "fixed-positon"
                      }`}>
                    <div className="col-sm-3">
                      <label
                        htmlFor="inputdateFormat"
                        className="col-form-label font-w600 control res-w cursorDefault">
                        {selectedLanguage.LstLanguageCodes.UI_Option}
                      </label>
                    </div>

                    <div className="col-sm-4 text-left">
                      <label
                        htmlFor="inputdateFormat"
                        className="col-form-label font-w600 control res-w cursorDefault">
                        {selectedLanguage.LstLanguageCodes.UI_DefaultSettings}
                      </label>
                    </div>

                    {settingFor === "Company" &&
                      settingConfigLevel !== "User" && (
                        <div className="col-sm-2 text-center px-0">
                          <label
                            htmlFor="inputdateFormat"
                            className="col-form-label font-w600 control res-w cursorDefault">
                            {
                              selectedLanguage.LstLanguageCodes
                                .UI_OverrideUserSettings
                            }
                          </label>
                        </div>
                      )}
                    {settingFor === "Company" && (
                      <div className="col-sm-2 text-center ps-2">
                        <label
                          htmlFor="inputdateFormat"
                          className="col-form-label font-w600 control res-w cursorDefault">
                          {selectedLanguage.LstLanguageCodes.UI_LockSettings}
                        </label>
                      </div>
                    )}
                    <div
                      className={`${settingFor === "Company"
                          ? "col-sm-1 history-column-company"
                          : "col-sm-2 history-column"
                        } text-center`}>
                      <label
                        htmlFor="inputdateFormat"
                        className="col-form-label font-w600 control res-w cursorDefault">
                        {selectedLanguage.LstLanguageCodes.UI_History}
                      </label>
                    </div>
                  </div>
                )}

                {userRole === "RDocsSupportAdmin" && isTabClickSearch && (
                  <>
                    <SettingsContainer
                      tabMenuText={tabMenuText}
                      configLevel={settingConfigLevel}
                    />
                  </>
                )}
                {(userRole === "RDocsCustomerAdmin" ||
                  userRole === "RDocsUser") && (
                    <>
                      <SettingsContainer
                        tabMenuText={tabMenuText}
                        configLevel={settingConfigLevel}
                      />
                    </>
                  )}
              </div>
            )}
          </div>
        </div>
        <WarnUnSaveChangesPopUp
          isOpen={modalIsOpen}
          onCancel={handlerModelCancel}
          onConfirm={SubmitChangedData}
        />
      </>
    );
  }
);

export default SettingContainerHeader;
