import { currentSelectedLanguage, storeIdentifyLeakers, storeIDLeakerLookupData, updateIDLeakerValue } from "../../../../StateManagement/actions";
import { useSelector } from "react-redux";
import useGetTabs from "../../../Pages/CommonSettings/hooks/useGetTabs";
import React, { useEffect, useMemo, useRef, useState, useImperativeHandle, forwardRef } from "react";
import { useDispatch } from 'react-redux';
import { createPortal } from "react-dom";
import { useNavigate } from 'react-router-dom';
import Alert from "../../../Controls/Alerts/Alerts";



function SelectField({ id, label, options, value,level,type,className = '',disableCipherShape=false, ...props }) {
  const dispatch = useDispatch();
  const selectedType=useRef();
  const onChangeHandler = (e) => {
    const type=selectedType.current.id;
    const level=selectedType.current.id.split('__')[1];
    dispatch(updateIDLeakerValue({ type: type.split('__')[0], value: e.target.value,level:level }));
  }

  return (
    <div className="mb-3 row align-items-center mx-1">
      <div className="col-sm-5">
        <label htmlFor={type} className="col-form-label font-w500 ms-3 control res-w">
          {label}
        </label>
      </div>
      <div className="col-sm-7 pe-4">
        <select
          id={`${type}__${level}`}
          className={`custom-inputBorder form-select form-control red-shadow border-r4 ${className}`}
          aria-label={label}
          value={value || ''}
          onChange={onChangeHandler}
          ref={selectedType}
          disabled={disableCipherShape}
          {...props}
        >
          {options?.map((option) => (
            <option key={option.key} value={option.key}>
              {option.keyValue}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}


function InputWithSelect({
  inputId, selectId, label, placeholder, selectOptions, value,type,level
}) {
  const dispatch = useDispatch();
  let inputValue=""
  let selectValue=""
  const selectedRef=useRef();
  const textRef=useRef();
  if(value){
    inputValue=value.split('-')[0]
    selectValue=value.split('-')[1]
  }
  const onTextChangeHandler = (e) => {
    const type = e.target.id.split('__')[0];
    const level = e.target.id.split('__')[1];
    let newValue = e.target.value;

    if (newValue.length > 12) {
      newValue = newValue.substring(0, 12);
    }

    inputValue = newValue;
    dispatch(updateIDLeakerValue({
      type: type.split('__')[0],
      value: newValue + '-' + selectValue,
      level: level
    }));
  }
  const onSelectChangeHandler = (e) => {
    const type=selectedRef.current.id.split('__')[0];
    const level=selectedRef.current.id.split('__')[1];
    selectValue=e.target.value
    dispatch(updateIDLeakerValue({ type: type.split('__')[0], value: inputValue+'-'+selectValue,level:level }));
  }
  return (
    <div className="mb-3 row align-items-center mx-1">
      <div className="col-sm-5">
        <label className="col-form-label font-w500 ms-3 control res-w">
          {label}
        </label>
      </div>
      <div className="col-sm-7 pe-4">
        <div className="input-group idliker-group red-shadow border-r4 custom-inputBorder">
          <input
            type="text"
            className="form-control "
            id={`${type}__${level}`}
            placeholder={placeholder}
            value={inputValue}
            ref={textRef}
            onChange={onTextChangeHandler} />
          <select id={`${type}__${level}`} ref={selectedRef} className="form-select" value={selectValue} onChange={onSelectChangeHandler}>
            {selectOptions.map((option) => (
              <option key={option.key} value={option.key}>
                {option.keyValue}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

const useGetCipherTextFormFields = () => {
  const selectedLanguage = useSelector(currentSelectedLanguage);
  const lookupData = useSelector((state) => state.identifyLeakers.lookupData);
  const cipherText = useSelector((state) => state.identifyLeakers.cipherText);

  let disableControl=false;

  function createCipherTextControls(id, label, settingType, type, options) {
    const value = cipherText.find((item) => item.type === settingType)?.keyValue || "";

    if(settingType=== "CipherPattern" && value !== "2") {
      disableControl = true;
    }

    return {
      id,
      label,
      type,
      options,
      value:(disableControl && settingType === "Shape") ? 0 : value,
      settingType,
      level:'CipherText',
      ...((disableControl && settingType === "Shape") ? { disableCipherShape : true } : {})
    }
  }



  return [
    createCipherTextControls(0, selectedLanguage.LstLanguageCodes.UI_CipherText, 'CipherText', 'select', lookupData.cipherTextOptions),
    createCipherTextControls(1, selectedLanguage.LstLanguageCodes.UI_Opacity, 'Opacity', 'select', lookupData.opacityOptions),
    createCipherTextControls(2, selectedLanguage.LstLanguageCodes.UI_CipherView, 'CipherView', 'select', lookupData.cipherViewOptions),
    createCipherTextControls(3, selectedLanguage.LstLanguageCodes.UI_CipherPattern, 'CipherPattern', 'select', lookupData.cipherPatternOptions),
    createCipherTextControls(4, selectedLanguage.LstLanguageCodes.UI_Shape, 'Shape', 'select', lookupData.shapeOptions),
  ];
};

const useFloatingTextFormFields = () => {
  const selectedLanguage = useSelector(currentSelectedLanguage);
  const lookupData = useSelector((state) => state.identifyLeakers.lookupData);
  const floatingText = useSelector((state) => state.identifyLeakers.floatingText);

  function createFloatingTextControls(id, label, settingType, type, options, placeholder) {
    const value = floatingText.find((item) => item.type === settingType)?.keyValue || "";
    return {
      id,
      label,
      type,
      options: options,
      placeholder,
      value,
      settingType,
      level:'FloatingText'
    }
  }
  const formFields = [
    createFloatingTextControls(0, selectedLanguage.LstLanguageCodes.UI_FloatingText, 'FloatingText', 'select', lookupData.floatingTextOptions),
    createFloatingTextControls(1, selectedLanguage.LstLanguageCodes.UI_SuffixPrefixFloatingText, 'SuffixPrefixFloatingText', 'input-with-select', lookupData.suffixPrefixOptions, selectedLanguage.LstLanguageCodes.UI_EnterText),
    createFloatingTextControls(2, selectedLanguage.LstLanguageCodes.UI_Opacity, 'Opacity', 'select', lookupData.opacityOptions),
    createFloatingTextControls(3, selectedLanguage.LstLanguageCodes.UI_Navigation, 'Navigation', 'select', lookupData.navigationOptions),
    createFloatingTextControls(4, selectedLanguage.LstLanguageCodes.UI_FontColor, 'FontColor', 'select', lookupData.fontColorOptions),
    createFloatingTextControls(5, selectedLanguage.LstLanguageCodes.UI_FontSize, 'FontSize', 'select', lookupData.fontSizeOptions),
    createFloatingTextControls(6, selectedLanguage.LstLanguageCodes.UI_Speed, 'Speed', 'select', lookupData.speedOptions),
  ];
  return formFields;
};

const CipherTextForm = () => {
  const formFields = useGetCipherTextFormFields();
  return (
    <div className="idleaker-text">
      {formFields.map(field => (
        <SelectField
          key={field.id}
          id={field.id}
          label={field.label}
          options={field.options}
          value={field.value}
          type={field.settingType}
          level={field.level}
          disableCipherShape={field.disableCipherShape}
        />
      ))}
    </div>
  );
};

const FloatingTextForm = () => {
  const formFields = useFloatingTextFormFields();
  return (
    <div className="idleaker-text">
      {formFields.map((field, index) => {
        if (field.type === 'input-with-select') {
          return (
            <InputWithSelect
              key={index}
              inputId={field.id}
              selectId={field.id}
              label={field.label}
              placeholder={field.placeholder}
              selectOptions={field.options}
              value={field.value}
              type={field.settingType}
              level={field.level}
            />
          );
        }
        return (
          <SelectField
            key={field.id}
            id={field.id}
            label={field.label}
            options={field.options}
            value={field.value}
            type={field.settingType}
            level={field.level}
          />
        );
      })}
    </div>
  )
}

const IdentifyLeakersModal = React.forwardRef(({ onClose }, ref) => {
  const navigate = useNavigate();
  const initialIdLeakerData = useSelector((state) => state.identifyLeakers);
  const [activeTab, setActiveTab] = useState();
  const tabs=useRef([]);
  const [isOpen, setIsOpen] = useState(false);
  const [initialValues, setInitialValues] = useState({ cipherText: [], floatingText: [] });
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("");
  const isSave = useRef(false);

  const className = useRef("idleakers modal fade");
  const selectedLanguage = useSelector(currentSelectedLanguage);
  const dispatch = useDispatch();

  const { getContentSecurityTabs } = useGetTabs();

  useEffect(() => {
    const { innerTabs } = getContentSecurityTabs();
    setActiveTab(innerTabs[0]?.id);
    tabs.current=innerTabs||[];
  }, [isOpen]);


  useEffect(() => {
     setTimeout(
          () => {
            setAlertMsg("");
            setAlertType("");
          },
          5000 
        );
  },[alertMsg]);

  const onCloseHandler = () => {
    dispatch(storeIdentifyLeakers({
      cipherText: initialValues.cipherText,
      floatingText: initialValues.floatingText
    }));

    className.current = "idleakers modal fade";
    setActiveTab(null);
    onClose(false,initialValues);
  };

  const onSaveHandler = () => {
    if(!validateCipherShape()){
      setAlertMsg(selectedLanguage.LstLanguageCodes.UI_SelectCipherShape);
      setAlertType("warning");
      return;
    }
    isSave.current = true;
    className.current = "idleakers modal fade";
    setActiveTab(null);
    onClose(false,initialValues);
  };

  function validateCipherShape() {
    const cipherPattern = initialIdLeakerData.cipherText.find(setting => setting.type === "CipherPattern");
    const cipherShape = initialIdLeakerData.cipherText.find(setting => setting.type === "Shape");
    if (cipherShape && cipherShape.keyValue === "0" && cipherPattern && cipherPattern.keyValue === "2") {
        return false;
    }
    return true;
  } 


  useImperativeHandle(ref, () => ({
    showModal: () => {
      try {
        const currentState = initialIdLeakerData;
        setInitialValues({
          cipherText: currentState.cipherText,
          floatingText: currentState.floatingText
        });

        setIsOpen(true);
        setActiveTab(tabs[0]?.id);
        className.current = "idleakers modal fade show d-block";
      } catch (error) {
        console.error("Error in showModal:", error);

      }
    },
    closeModal: () => {
      setIsOpen(false);
      className.current = "idleakers modal fade";
      setActiveTab(null);
    },
  }));





  return isOpen && createPortal(
    <>
      <Alert
        alertType={alertType}
        alertMsg={alertMsg}
      ></Alert>
      <div className={className.current} id="myModal" role="dialog">
        <div
          className="modal-dialog modal-dialog-centered modal-lg "
          style={{}}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 class="d-flex align-items-center text-danger fw-bold mb-0">
                {selectedLanguage.LstLanguageCodes.UI_IDLeakers}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCloseHandler}></button>
            </div>
            <div className="modal-body p-0">
              <div className="manageTabs-page idleaker-page">
                <ul className="nav nav-tabs" role="tablist">
                  {tabs.current.map((tab) => (
                    <li
                      role="presentation"
                      onClick={() => setActiveTab(tab.id)}
                      className={`nav-item  ${activeTab === tab.id ? "active" : ""
                        }`}
                      key={tab.id}>
                      <a
                        role="tab"
                        className={`nav-link d-flex align-items-center inner-tab ${activeTab === tab.id ? "active" : ""
                          }`}>
                        <span class="material-icons font-20">
                          {tab.icontext}
                        </span>
                        <span className="ms-1">{tab.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="tab-content idLeakerScroll">
                  <>
                    {tabs.current.map((tab) =>
                      activeTab === tab.id && (
                        <div
                          key={tab.id}
                          className="tab-pane fade show active mt-3"
                          role="tabpanel"
                        >
                          {tab.id === selectedLanguage.LstLanguageCodes.UI_CipherTextTab && <CipherTextForm />}
                          {tab.id === selectedLanguage.LstLanguageCodes.UI_FloatingTextTab && <FloatingTextForm />}
                        </div>
                      )
                    )}
                  </>
                </div>
              </div>
            </div>
            <div className="modal-footer idleaker-footer">
              <button
                type="button"
                title="Cancel"
                class="btn btn-danger px-2 me-2 ms-1 w-140p truncate"
                data-bs-dismiss="modal"
                onClick={onCloseHandler}>
                Cancel
              </button>
              <button
                type="button"
                title="Save"
                class="btn btn-primary px-2 ms-1 w-140p truncate"
                onClick={onSaveHandler}>
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.getElementById("modal-popup")
  );
});

export default IdentifyLeakersModal;
