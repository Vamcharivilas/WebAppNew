import { useEffect, useRef, useState } from "react";
import useGetTabs from "../hooks/useGetTabs";
import { useSelector } from "react-redux";
import { currentSelectedLanguage } from "../../../../StateManagement/actions";
import ControlMenu from "../SettingControls/Controls";
import axios from "axios";
import APIRequest from "../../../../Services/commonAPIConsumer";
import { Preview } from "@mui/icons-material";
import PreviewPopup from "../../../Controls/ModalPopUp/PreviewPopup";
import LoadingSpinner from "../../../Controls/Spinner/LoadingSpinner";
import { type } from "@testing-library/user-event/dist/type";
export default function TabLayout({ tabMenuText, controlData }) {
  const [activeTab, setActiveTab] = useState();
  const { getContentSecurityTabs, getSecurityLevelTabs } = useGetTabs();
  const selectedLanguage = useSelector(currentSelectedLanguage);
  const settingFor = useSelector((state) => state.settings.settingFor);
   const settings = useSelector((state) => state.settings);
const tabMap = {
  Personal: "personalTab",
  Company: "companyTab",
  Admin: "AdminTab",
};
 const [openLoader, setOpen] = useState(false);
   const [openLoaderSearch, setOpenLoaderSearch] = useState(false);
const [imagePreview, setImagePreview] = useState(null);
const [FloatingTextSettings, setFloatingTextSettings] = useState(null);
const [ispreviewClick,setIsPreviewClick] = useState(false);
 let cipherTextSettings = [];
 let cipherTextSettingsChanged = [];
  const [tabs, setTabs] = useState([]);
  const level=useRef("");

  useEffect(() => {
    const { innerTabs } = tabMenuText !== "ContentSecurity"
      ? getSecurityLevelTabs()
      : getContentSecurityTabs();
    setTabs(innerTabs);
    setActiveTab(innerTabs[0]?.id);
  }, [tabMenuText]);

  const onTabSelectionHandler = (tabId) => {
    setActiveTab(tabId);
    
  }
const handleCloseFnLnModal = () => {
  setIsPreviewClick(false);
}

const handlePreview = async () => {
  try {

const tabKey =  tabMap[
        settings.settingFor === "User" ? "Personal" : settings.settingFor
        ];
        setOpen(true);
        setOpenLoaderSearch(true);
      let cipherTextSettings = [];
        cipherTextSettings = settings[tabKey]?.settingsData[0]?.cipherText;
         cipherTextSettingsChanged = cipherTextSettings
          .map((setting) => ({
            type: setting.type,
            keyvalue: setting.keyValue,
            keyCollection: setting.keyCollection,
            isOverride: setting.isOverride,
            isLock: setting.isLock,
          }));
          let floatingTextSettings = [];
          floatingTextSettings = settings[tabKey]?.settingsData[0]?.floatingText;
          const floatingTextSettingsChanged = floatingTextSettings
          .map((setting) => ({  
            type: setting.type,
            keyvalue: setting.keyValue, 
          }));
          setFloatingTextSettings(floatingTextSettingsChanged);
    const formData = new FormData();
    formData.append("identifyLeakers", JSON.stringify(cipherTextSettingsChanged));

    const response = await APIRequest.POST(
      formData,
      `${process.env.REACT_APP_API +"/docs/IdLeakersPreview"
      }`
    );
    if(response.previewImages == null || response.previewImages.length === 0){
      setOpen(false);
      setOpenLoaderSearch(false);
       setIsPreviewClick(false);
       return;
    }else{
    setImagePreview(response.previewImages); 
    setIsPreviewClick(true);
    setOpen(false);
    setOpenLoaderSearch(false);
    console.log("Preview response:", response);
    }
  } catch (error) {
    console.error("Error while previewing:", error);
    setOpen(false);
    setOpenLoaderSearch(false);
    setIsPreviewClick(false);
  }
};

  const levelMap = {
    ["DirectSendDefaults"]: {
      [selectedLanguage.LstLanguageCodes.UI_TrackViews]: 'l1',
      [selectedLanguage.LstLanguageCodes.UI_TrackReaders]: 'l2',
      [selectedLanguage.LstLanguageCodes.UI_LimitReaders]: 'l3'
    },
    ["ContentSecurity"]: {
      [selectedLanguage.LstLanguageCodes.UI_CipherTextTab]: 'cipherText',
      [selectedLanguage.LstLanguageCodes.UI_FloatingTextTab]: 'floatingText'
    }
  };

  level.current = levelMap[tabMenuText]?.[activeTab] || '';

  const levelMap2 = {
    ["DirectSendDefaults"]: {
      [selectedLanguage.LstLanguageCodes.UI_TrackViews]: 'L1',
      [selectedLanguage.LstLanguageCodes.UI_TrackReaders]: 'L2',
      [selectedLanguage.LstLanguageCodes.UI_LimitReaders]: 'L3'
    },
    ["ContentSecurity"]: {
      [selectedLanguage.LstLanguageCodes.UI_CipherTextTab]: 'cipherText',
      [selectedLanguage.LstLanguageCodes.UI_FloatingTextTab]: 'floatingText'
    }
  };

  const LevelControls =  controlData?.[levelMap2[tabMenuText]?.[activeTab]] || [];
   const tabKey =
          tabMap[
          settings.settingFor === "User" ? "Personal" : settings.settingFor
          ];
  
  // console.log("LevelControls", LevelControls);

  // console.log("controlData", controlData);
  let commonControls=[];
  let isOverride="false";
  let isLock="false";
  if(LevelControls.length>0){
    commonControls=[...LevelControls];
    if(tabMenuText === "DirectSendDefaults"){
      const isVotingSelected=commonControls.some(s => s.settingType === "Voting" && s.value==="false");
      if(isVotingSelected){
        commonControls = commonControls.filter(s => s.settingType !== "ShareVotes")
      }
    }else if(tabMenuText === "ContentSecurity"){
      const isCipherPattern=commonControls.some(s => s.settingType === "CipherPattern" && s.value!=="2");
      if(isCipherPattern){
        commonControls = commonControls.filter(s => s.settingType !== "Shape")
      }
    }
    isOverride = commonControls.filter((setting) => setting.Override === "true").length === commonControls.length ? "true" : "false"
    isLock = commonControls.filter((setting) => setting.Lock === "true").length === commonControls.length ? "true" : "false"
  }


  return (
    <div className="tabs-page tabbed">
      
    
      <ul className="nav nav-tabs" role="tablist">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            role="presentation"
            onClick={() => onTabSelectionHandler(tab.id)}
            className={`nav-item ${activeTab === tab.id ? "active" : ""}`}>
            <a
              role="tab"
              className={`nav-link d-flex align-items-center ${activeTab === tab.id ? "active" : ""
                }`}>
              <span class={tab.className}>
               {tab.icontext}
              </span>
              <span className="ms-1">{tab.label}</span>
            </a>
          </li>

        ))}
        {tabMenuText === "ContentSecurity" &&
          <li className=" ms-auto no-tabbed">
            <a
              role="button"
              onClick={handlePreview}
              title="Preview"
              className="nav-link d-flex align-items-center"
              style={{ cursor: "pointer",color:"#2f3542" }}
            >
              <span className="material-icons font-24">preview</span>
              {/* <span className="ms-1">Preview</span> */}
            </a>
          </li>
        }
      </ul>
      
      
      <div className="tab-content">
        <div
          className="tab-pane fade show active"
          role="tabpanel"
          key={activeTab}>
          <div className="pt-3 mt-2">
            {settingFor === "Company" && (
              <ControlMenu
                containerClassname={`mb-3 row align-items-center mx-1`}
                settingType={"SelectAll"}
                companyLevel={settingFor === "Company" ? true : false}
                selectAll={true}
                configLevel={LevelControls[0]?.configLevel}
                level={level.current}
                Override={
                  isOverride
                }
                Lock={
                  isLock
                }
              />
            )}
            {LevelControls.map((control) => {
              return (
                <>
                  <ControlMenu
                    key={control.id}
                    {...control}
                    companyLevel={settingFor === "Company" ? true : false}
                  />
                </>
              );
            })}
          </div>
        </div>
      </div>
      <PreviewPopup imagePreview = {imagePreview} isOpenModal={ispreviewClick} handleCloseFnLnModal= {handleCloseFnLnModal} floatingTextSettings={FloatingTextSettings}/>
      {openLoader ? (
              <LoadingSpinner
                className={openLoaderSearch ? "backgroundTransprent" : undefined}
              />
            ) : null}
    </div>
    
  );
}
