import { useEffect, useRef, useState } from "react";
import OpenNotes from "./OpenNotes";
import PendingRequestTable from "./PendingRequestTable";
import { useNavigate } from "react-router-dom";
import APIRequest from "../../../Services/commonAPIConsumer";
import AIAutoLockPendingReqTable from "./AIAutoLockPendingReqTable";
import Alert from "../../Controls/Alerts/Alerts";
import LoadingSpinner from "../../Controls/Spinner/LoadingSpinner";
import { AiOutlineCloseCircle } from "react-icons/ai";

export default function PendingRequestHeaderBar({
  languageTranslations,
  dateFormatValueUpper,
  activeTabName,
}) {
  let currentPagevalue = 1;
  let currentPageViewCount = 25;

  const selectedRequestAI = useRef([]);
  const [selectAllAI, setSelectAllAI] = useState(false);
  const [pendingRequestAccessButtonHide, setpendingRequestAccessButtonHide] = useState(false);
  const [pendingRequestAIButtonHide, setpendingRequestAIButtonHide] = useState(false);
  const [searchClickEventFiredForpendingRequestAccess, setsearchClickEventFiredForpendingRequestAccess] = useState('');
  const [requestStatus, setRequestStatus] = useState("Pending");
  const selectedRequest = useRef();
  const documentIDRef = useRef();
  const subjectRef = useRef();
  const receipentRef = useRef();
  const documentNameRef = useRef();
   const [showOwnerWhenApply, setShowOwnerWhenApply] = useState("");
const [showOwnerCompany, setShowOwnerCompany] = useState(false);
  const selectedRef = useRef([]);
  const [isOpenNotes, setIsOpenNotes] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [ownerSearch, setOwnerSearch] = useState("");
  const [
    sendingRequestApproveDeclineFlag,
    setSendingRequestApproveDeclineFlag,
  ] = useState("");
  const [pendingRequestAccessTabFlag, setPendingRequestAccessTabFlag] =
    useState("L3");
  const [fetchWithCurrentStatus, setFetchWithCurrentStatus] =
    useState("Pending");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPagesCount, setTotalPagesCount] = useState();
  const [isDisableNext, setIsDisableNext] = useState(false);
  const [isDisablePrev, setisDisablePrev] = useState(false);
  const [pageView, setPageView] = useState(25);
  const [searchFilterPopup, setSearchFilterPopup] = useState(false);
  const paginationAttributes = {
    currentPage,
    totalPages: totalPagesCount,
    DisableNext: isDisableNext,
    DisablePrev: isDisablePrev,
  };
 const [companySearch, setCompanySearch] = useState(() => {
      const storedUserRole = localStorage.getItem("UserRole");
      if (storedUserRole === "RDocsSupportAdmin") {
        return localStorage.getItem("Companyname");
      } else {
        return "";
      }
    });
    const [isShowTuneIcon, setIsShowTuneIcon] = useState(true);
  const [rdocsLevel, setRdocsLevel] = useState("");
  const history = useNavigate();
  const [openLoader, setOpen] = useState(false);
  const [openLoaderSearch, setOpenLoaderSearch] = useState(false);
  const [orgLstPendingRequestAccess, setOrgLstPendingRequestAccess] = useState(
    []
  );
 const [showCompanyWhenApply, setShowCompanyWhenApply] = useState("");
  const [noRecordsFoundPendingAccess, setNoRecordsFoundPendingAccess] =
    useState(false);
  const [fetchWithCurrentStatusAI, setFetchWithCurrentStatusAI] =
    useState("Pending");
  const [isClear, setIsClear] = useState(false);
  const onClickSearchHandler = () => {
    setCurrentPage(1);
    if (selectedRequest.current.value == languageTranslations.UI_MyRequests) {
      setShowCompanyWhenApply("");
      setOwnerSearch("");
      setShowOwnerWhenApply("");

    }
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(
        selectedRequest.current.value,
        documentIDRef.current.value,
        subjectRef.current.value,
        pendingRequestAccessButtonHide == false ? receipentRef.current.value : '',
        pendingRequestAccessButtonHide == true ? documentNameRef.current.value : '',
       ownerSearch,
       localStorage.getItem("UserRole") === "RDocsCustomerAdmin" ? localStorage.getItem("Companyname") : companySearch
      )
      : AutoLockPendingRequest(
        selectedRequest.current.value,
        documentIDRef.current.value,
        subjectRef.current.value,
        pendingRequestAIButtonHide == false ? receipentRef.current.value : '',
        pendingRequestAIButtonHide == true ? documentNameRef.current.value : '', 
        ownerSearch, 
        localStorage.getItem("UserRole") === "RDocsCustomerAdmin" ? localStorage.getItem("Companyname") : companySearch      
      );
    setRequestStatus(selectedRequest.current.value);
    pendingRequestAccessTabFlag === "L3"
      ? selectedRef.current.map((element) => (
        element != null ? element.checked = false : ''
      ))
      : selectedRequestAI.current.map((element) => (element != null ? element.checked = false : ''));

    pendingRequestAccessTabFlag === "L3"
      ? setSelectAll(false)
      : setSelectAllAI(false);
    setIsClear((prev) => !prev);
    setsearchClickEventFiredForpendingRequestAccess(selectedRequest.current.value == languageTranslations.UI_MyRequests ? selectedRequest.current.value : '');

  };
  useEffect(() => {
    var pendingrequest = localStorage.getItem("PendingRequesttab");
    setsearchClickEventFiredForpendingRequestAccess('');
    if (
      pendingrequest != null &&
      pendingrequest != "" &&
      pendingrequest == "true"
    ) {
      onHandleL3DocAccess();
      localStorage.setItem("PendingRequesttab", "false");
    } else {
      var AIpendingrequesttab = localStorage.getItem("AIPendingRequesttab");
      var AIpendingrequest = localStorage.getItem("AIPendingRequest");
      if (
        AIpendingrequesttab != null &&
        AIpendingrequesttab != "" &&
        AIpendingrequesttab == "true"
      ) {
        onHandleAIAutoLockAccess();
        localStorage.setItem("AIPendingRequesttab", "false");
      } else if (
        AIpendingrequest != null &&
        AIpendingrequest != "" &&
        AIpendingrequest == "true"
      ) {
        onHandleAIAutoLockAccess();
        localStorage.setItem("AIPendingRequest", "false");
      } else {
        onHandleL3DocAccess();
      }
    }
  }, [activeTabName]);

  const openClickL3Access = (id) => {
    setOrgLstPendingRequestAccess(
      orgLstPendingRequestAccess.map((element) => {
        if (element.id == id) {
          element.open = element.open == true ? false : true;
        }
        return element;
      })
    );
  };

  const onOpenClick = (id) => {
    setOrgAutoLockLstPendingRequestAccess(
      orgAutoLockLstPendingRequestAccess.map((element) => {
        if (element.id == id) {
          element.open = element.open == true ? false : true;
        }
        return element;
      })
    );
  };
  const onHandleL3DocAccess = () => {
    setCurrentPage(1);
    setIsDisableNext(false);
    setsearchClickEventFiredForpendingRequestAccess('');
    setPendingRequestAccessTabFlag("L3");
    documentIDRef.current.value = "";
    if (receipentRef.current1 = null) {
      receipentRef.current.value = "";
    }
    else if (documentNameRef.current != null) {
      documentNameRef.current.value = "";
    }
    subjectRef.current.value = "";
 if( localStorage.getItem("UserRole") === "RDocsSupportAdmin"){setShowCompanyWhenApply(localStorage.getItem("Companyname"));
   setCompanySearch(localStorage.getItem("Companyname"));
 }
  else setShowCompanyWhenApply("");   
  setOwnerSearch(""); 
  setShowOwnerWhenApply("");
     
    setSearchFilterPopup(false);
    selectedRef.current
      .filter((ele) => ele != null)
      .map((element) => (element.checked = false));
    selectedRequest.current.value = "Pending";
    setRequestStatus(selectedRequest.current.value);
    setSelectAll(false);
    setOrgAutoLockLstPendingRequestAccess([]);
    setTotalPagesCount(0);
    if(localStorage.getItem("UserRole") !== "RDocsUser") pendingRequestAccess("Pending","","","","","",localStorage.getItem("Companyname"));
    else pendingRequestAccess();
    setIsClear((prev) => !prev);
    document.getElementById("black-icon").style.display = "none";
    document.getElementById("red-icon").style.display = "block";
    document.getElementById("ai-red-icon").style.display = "none";
    document.getElementById("ai-black-icon").style.display = "block";
    setpendingRequestAccessButtonHide(false);
    setpendingRequestAIButtonHide(false);
  };

  const onHandleAIAutoLockAccess = () => {
    setCurrentPage(1);
    setIsDisableNext(false);
    setsearchClickEventFiredForpendingRequestAccess('');
    setPendingRequestAccessTabFlag("AI");
    documentIDRef.current.value = "";
    if (receipentRef.current != null) {
      receipentRef.current.value = "";
    }
    else if (documentNameRef.current != null) {
      documentNameRef.current.value = "";
    }
    subjectRef.current.value = "";
  if( localStorage.getItem("UserRole") === "RDocsSupportAdmin") setShowCompanyWhenApply(localStorage.getItem("Companyname"));
  else setShowCompanyWhenApply("");
    setSearchFilterPopup(false);
    setOwnerSearch("");
    setShowOwnerWhenApply("");
    setCompanySearch(localStorage.getItem("Companyname"));
     selectedRequestAI.current
      .filter((ele) => ele != null)
      .map((element) => (element.checked = false));
    selectedRequest.current.value = "Pending";
    setRequestStatus(selectedRequest.current.value);
    setSelectAllAI(false);
    setOrgLstPendingRequestAccess([]);
    setTotalPagesCount(0);
    if(localStorage.getItem("UserRole") !== "RDocsUser") AutoLockPendingRequest("Pending","","","","","",localStorage.getItem("Companyname"));
    else AutoLockPendingRequest();
    setIsClear((prev) => !prev);
    document.getElementById("red-icon").style.display = "none";
    document.getElementById("black-icon").style.display = "block";
    document.getElementById("ai-black-icon").style.display = "none";
    document.getElementById("ai-red-icon").style.display = "block";
    setpendingRequestAccessButtonHide(false);
    setpendingRequestAIButtonHide(false);
  };
  const [
    orgAutoLockLstPendingRequestAccess,
    setOrgAutoLockLstPendingRequestAccess,
  ] = useState([]);
  const [alertMsg, setAlertMsg] = useState("");
  const [sendingApproveDeclnAutoLockFlag, setSendingApproveDeclnAutoLockFlag] =
    useState("");
  const [alertType, setAlertType] = useState("");
const onClickSearchFilter = () => {
    setSearchFilterPopup(true);
  };
  const handleCloseModalSearch = () => {
    setSearchFilterPopup(false);
  };
  const onClearSearchHandler = () => {
    setCurrentPage(1);
    setsearchClickEventFiredForpendingRequestAccess('');
    documentIDRef.current.value = "";
    if (pendingRequestAccessTabFlag === "L3") {
      if (!pendingRequestAccessButtonHide) {
        receipentRef.current.value = "";
      }
      else {
        documentNameRef.current.value = "";
      }
    }
    if (pendingRequestAccessTabFlag === "AI") {
      if (!pendingRequestAIButtonHide) {
        receipentRef.current.value = "";
      }
      else {
        documentNameRef.current.value = "";
      }
    }
    subjectRef.current.value = "";
setOwnerSearch("") ;   // companySearchRef.current.value = "";
setShowOwnerWhenApply("");
setShowCompanyWhenApply("");
    setCompanySearch('');
   setSearchFilterPopup(false);
    setpendingRequestAccessButtonHide(false);
    setpendingRequestAIButtonHide(false);
    pendingRequestAccessTabFlag === "L3"
      ? selectedRef.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false))
      : selectedRequestAI.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false));
    selectedRequest.current.value = "Pending";
    setRequestStatus(selectedRequest.current.value);
    pendingRequestAccessTabFlag === "L3"
      ? setSelectAll(false)
      : setSelectAllAI(false);
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess()
      : AutoLockPendingRequest();
    setIsClear((prev) => !prev);
  };
useEffect(() => {
  if( localStorage.getItem("UserRole") === "RDocsSupportAdmin"){
   setShowCompanyWhenApply(companySearch);
  }else{
    setShowCompanyWhenApply("");
  }
 }, 
  []);
  useEffect(() => {
    setTimeout(() => {
      setAlertMsg("");
      setAlertType("");
    }, 5000);
  }, [alertType]);
  async function AutoLockPendingRequest(
    selectedStatus = "Pending",
    docId = "",
    subject = "",
    recepient = "",
    documentName = "",
    ownerSearch = "",
    companySearch = ""
  ) {
    try {
      var url = `${process.env.REACT_APP_API +
        process.env.REACT_APP_API_PendingRequestAccessAutoLock
        }`;
      url =
        url +
        "?status=" +
        selectedStatus +
        "&DocumentId=" +
        docId +
        "&Subject=" +
        subject +
        "&Recipient=" +
        recepient +
        "&DocumentName=" + documentName +
         "&owner=" + ownerSearch +
          "&company=" + companySearch +
        "&currentPage=" +
        currentPagevalue +
        "&pageSize=" +
        currentPageViewCount;
      var jsonDocs = await APIRequest.GET("", url);
      if (jsonDocs && jsonDocs === "Server maintenance") {
        history("/maintenance");
        return;
      } else if (
        jsonDocs.errorMessage != undefined &&
        jsonDocs.errorMessage != ""
      ) {
        setAlertMsg(jsonDocs.errorMessage);
        setAlertType("warning");
        return;
      }
      if (jsonDocs.autolockaccessdetails != "") {
        jsonDocs.autolockaccessdetails.map(
          (item, i) => (item.selection = false)
        );
        jsonDocs.autolockaccessdetails.map((item, i) => (item.open = false));
        setNoRecordsFoundPendingAccess(false);
      } else {
        setNoRecordsFoundPendingAccess(true);
        // setOrgAutoLockLstPendingRequestAccess([]);
        // setTotalPagesCount(0);
      }
      setOrgAutoLockLstPendingRequestAccess(
        JSON.parse(JSON.stringify(jsonDocs.autolockaccessdetails))
      );
      setTotalPagesCount(jsonDocs.totalCount);
    } catch (error) {
      return;
    }
  }
  const clearCompanySearch = () => {
    setShowCompanyWhenApply("");
    setCompanySearch("");
  };
  const clearOwnerSearch = () => {
setShowOwnerWhenApply("");
setOwnerSearch("");
};

  async function pendingRequestAccess(
    selectedStatus = "Pending",
    docId = "",
    subject = "",
    recepient = "",
    documentName = "",
    ownerSearch = "",
    companySearch = ""
  ) {
    //setOpenLoaderSearch(true);
    try {

      var url = `${process.env.REACT_APP_API +
        process.env.REACT_APP_API_PendingRequestAccess
        }`;
      url =
        url +
        "?status=" +
        selectedStatus +
        "&DocumentId=" +
        docId +
        "&Subject=" +
        subject +
        "&Recipient=" + recepient +
        "&DocumentName=" + documentName +
        "&owner=" + ownerSearch +
        "&company=" + companySearch +
        "&currentPage=" +
        currentPagevalue +
        "&pageSize=" +
        currentPageViewCount;
      var jsonDocs = await APIRequest.GET("", url);
      if (jsonDocs && jsonDocs === "Server maintenance") {
        history("/maintenance");
        return;
      } else if (
        jsonDocs.errorMessage != undefined &&
        jsonDocs.errorMessage != ""
      ) {
        setAlertMsg(jsonDocs.errorMessage);
        setAlertType("warning");
        return;
      }
      if (jsonDocs.rpdaccessdetails != "") {
        jsonDocs.rpdaccessdetails.map((item, i) => (item.selection = false));
        setNoRecordsFoundPendingAccess(false);
      } else {
        setNoRecordsFoundPendingAccess(true);
      }
      setOrgLstPendingRequestAccess(
        JSON.parse(JSON.stringify(jsonDocs.rpdaccessdetails))
      );
      setTotalPagesCount(jsonDocs.totalCount);
    } catch (error) {
      return;
    }
  }
  const onHandlerApproveDeclineRequest = (status, currentStatus) => {
    selectedRef.current = selectedRef.current.filter((r) => r !== null);
    if (
      selectedRef.current &&
      selectedRef.current.filter((element) => element.checked === true).length >
      0
    ) {
      setOrgLstPendingRequestAccess((prev) => {
        return prev.map((req, i) => {
          return selectedRef.current[i].checked
            ? { ...req, selection: (req.selection = true) }
            : { ...req, selection: (req.selection = false) };
        });
      });
      setIsOpenNotes(true);
      setSendingRequestApproveDeclineFlag(status);
      setFetchWithCurrentStatus(currentStatus);
      documentIDRef.current.value = "";
      receipentRef.current.value = "";
      subjectRef.current.value = "";
          setSearchFilterPopup(false);
      // setOwnerSearch("");
      // companySearchRef.current.value = "";
    // setCompanySearch('');
      setsearchClickEventFiredForpendingRequestAccess('');
      selectedRef.current.filter((element) => element.checked === true)
        .length === selectedRef.current.length
        ? setSelectAll(true)
        : setSelectAll(false);
    } else {
      setAlertMsg(languageTranslations.UI_PleaseSelectAtleastOne + ".");
      setAlertType("warning");
    }
  };

  const onHandlerApproveDeclineRequestAutoLock = (status, currentStatus) => {
    selectedRequestAI.current = selectedRequestAI.current.filter(
      (r) => r !== null
    );
    if (
      selectedRequestAI.current &&
      selectedRequestAI.current.filter((element) => element.checked === true)
        .length > 0
    ) {
      setOrgAutoLockLstPendingRequestAccess((prev) => {
        return prev.map((req, i) => {
          return selectedRequestAI.current[i].checked
            ? { ...req, selection: (req.selection = true) }
            : { ...req, selection: (req.selection = false) };
        });
      });
      setIsOpenNotes(true);
      setSendingApproveDeclnAutoLockFlag(status);
      setFetchWithCurrentStatusAI(currentStatus);
      setsearchClickEventFiredForpendingRequestAccess('');
      let productFeature = "Track Views";
      orgAutoLockLstPendingRequestAccess.map((item, i) => {
        if (productFeature == "Track Views" && selectedRequestAI.current[i].checked == true && (item.productFeature == "Track Readers" || item.productFeature == "Limit Readers")) {
          productFeature = item.productFeature;
        }
      })
      // const singleRecord = orgAutoLockLstPendingRequestAccess[0];
      // const productFeature = singleRecord ? singleRecord.productFeature : null;
      setRdocsLevel(productFeature);
      selectedRequestAI.current.filter((element) => element.checked === true)
        .length === selectedRequestAI.current.length
        ? setSelectAllAI(true)
        : setSelectAllAI(false);
    } else {
      setAlertMsg(languageTranslations.UI_PleaseSelectAtleastOne + ".");
      setAlertType("warning");
    }
  };

  const handleOpenNotesClose = () => {
    setIsOpenNotes(false);
  };
  const handleContinueAutoLock = async (senderNotes, notifyToReader) => {
    console.log(orgLstPendingRequestAccess);
    console.log(senderNotes);
    documentIDRef.current.value = "";
    receipentRef.current.value = "";
    subjectRef.current.value = "";
    setCompanySearch("");
    setOwnerSearch("");
    setShowCompanyWhenApply("");
    setShowOwnerWhenApply("");
    setIsOpenNotes(false);
    var items = orgAutoLockLstPendingRequestAccess.filter(
      (element) => element.selection === true
    );
    try {
      setOpen(true);
      setOpenLoaderSearch(true);
      for (const item of items) {
        var requestAccessUpdate = {
          id: item.id,
          documentId: item.documentId,
          senderNotes: senderNotes.trim(),
          status: sendingApproveDeclnAutoLockFlag,
          NotifyReader: notifyToReader,
        };
        var response = await APIRequest.PUT(
          JSON.stringify(requestAccessUpdate),
          `${process.env.REACT_APP_API +
          process.env.REACT_APP_API_PendingRequestAccessUpdateAutoLock
          }`
        );
        if (response && response === "Server maintenance") {
          history("/maintenance");
          return;
        }
      }
      setOpen(false);
      setOpenLoaderSearch(false);
    } catch {
      setOpen(false);
      setOpenLoaderSearch(false);
    }
    setIsOpenNotes(false);
    AutoLockPendingRequest(fetchWithCurrentStatusAI);
    selectedRequestAI.current.map((element) => (element.checked = false));
    setSelectAllAI(false);
    setIsClear((prev) => !prev);
     setCompanySearch("");
    setOwnerSearch("");
    setShowCompanyWhenApply("");
    setShowOwnerWhenApply("");
  };

  const handleContinue = async (senderNotes, notifyToReader) => {
    console.log(orgLstPendingRequestAccess);
    console.log(senderNotes);
    setOpen(true);
    setOpenLoaderSearch(true);
    var items = orgLstPendingRequestAccess.filter(
      (element) => element.selection === true
    );
    for (const item of items) {
      const mobileDetails=item.mobileNumber.split(" ");
      let mobileNumber="";
      let mobileCountryCode="";
      if(mobileDetails.length > 1){
        mobileNumber = item.mobileNumber.split(" ")[1];
        mobileCountryCode = item.mobileNumber.split(" ")[0];
      }
      var requestAccessUpdate = {
        id: item.id,
        documentId: item.documentId,
        mobileNumber: item.mobileNumber,
        mobileCountryCode: mobileCountryCode,
        firstName: item.firstName,
        lastName: item.lastName,
        senderNotes: senderNotes.trim(),
        status: sendingRequestApproveDeclineFlag,
        NotifyReader: notifyToReader,
      };
      var response = await APIRequest.PUT(
        JSON.stringify(requestAccessUpdate),
        `${process.env.REACT_APP_API +
        process.env.REACT_APP_API_PendingRequestAccessUpdate
        }`
      );
      if (response && response === "Server maintenance") {
        history("/maintenance");
        return;
      }
    }
     documentIDRef.current.value = "";
    receipentRef.current.value = "";
    subjectRef.current.value = "";
    setCompanySearch("");
    setOwnerSearch("");
    setShowCompanyWhenApply("");
    setShowOwnerWhenApply("");
    setIsOpenNotes(false);
    pendingRequestAccess(fetchWithCurrentStatus);
    selectedRef.current.map((element) => (element.checked = false));
    setSelectAll(false);
    setOpen(false);
    setOpenLoaderSearch(false);
  };

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    currentPagevalue = pageNumber;
    currentPageViewCount = pageView;
    if (pageNumber === totalPagesCount) {
      setIsDisableNext(true);
      setisDisablePrev(false);
    } else if (pageNumber === 1) {
      setisDisablePrev(true);
      setIsDisableNext(false);
    } else {
      setisDisablePrev(false);
      setIsDisableNext(false);
    }
    pendingRequestAccessTabFlag === "L3"
      ? selectedRef.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false))
      : selectedRequestAI.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false));
    pendingRequestAccessTabFlag === "L3"
      ? setSelectAll(false)
      : setSelectAllAI(false);
      if(localStorage.getItem("UserRole") === "RDocsCustomerAdmin"){
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", companySearch != "" ? companySearch : localStorage.getItem("Companyname"))
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", companySearch != "" ? companySearch : localStorage.getItem("Companyname"));
  }else if(localStorage.getItem("UserRole") === "RDocsSupportAdmin"){
    pendingRequestAccessTabFlag === "L3" ?
      pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", companySearch)
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", companySearch);
  }else{ 
    pendingRequestAccessTabFlag === "L3" ?
      pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", "")
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", "");
  }
  };
  const onPrevClick = () => {
    setCurrentPage(currentPage - 1);
    currentPagevalue = currentPage - 1;
    currentPageViewCount = pageView;
    if (currentPage === 1) {
      setisDisablePrev(true);
      setIsDisableNext(false);
    } else {
      setisDisablePrev(false);
      setIsDisableNext(false);
    }
    pendingRequestAccessTabFlag === "L3"
      ? selectedRef.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false))
      : selectedRequestAI.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false));
    pendingRequestAccessTabFlag === "L3"
      ? setSelectAll(false)
      : setSelectAllAI(false);
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", companySearch)
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", companySearch);
  };
 const handleSearchApply = () => {
    // setShowOwnerWhenApply(ownerSearch);
    setSearchFilterPopup(false);
     setShowOwnerCompany(true);
     setShowOwnerWhenApply(ownerSearch);
     if( localStorage.getItem("UserRole") === "RDocsSupportAdmin")
       setShowCompanyWhenApply(companySearch);
    const userRole = localStorage.getItem("UserRole");
    if (userRole === "RDocsCustomerAdmin") {
      setCompanySearch("");
    }
  };
  const handleSearchClear = () => {
    // companySearchRef.current.value = "";
    setCompanySearch("");
    setOwnerSearch("");
    setShowCompanyWhenApply("");
    setShowOwnerWhenApply("");
  }
  const onNextClick = () => {
    setCurrentPage(currentPage + 1);
    currentPagevalue = currentPage + 1;
    currentPageViewCount = pageView;
    if (currentPage === totalPagesCount) {
      setIsDisableNext(true);
      setisDisablePrev(false);
    } else {
      setisDisablePrev(false);
      setIsDisableNext(false);
    }
    pendingRequestAccessTabFlag === "L3"
      ? selectedRef.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false))
      : selectedRequestAI.current
        .filter((ele) => ele != null)
        .map((element) => (element.checked = false));
    pendingRequestAccessTabFlag === "L3"
      ? setSelectAll(false)
      : setSelectAllAI(false);
   if (localStorage.getItem("UserRole") === "RDocsCustomerAdmin") {
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", localStorage.getItem("Companyname"))
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", localStorage.getItem("Companyname"));
   } else if (localStorage.getItem("UserRole") === "RDocsSupportAdmin") {
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", companySearch)
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", companySearch);
   }else {
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value)
      : AutoLockPendingRequest(selectedRequest.current.value);
   }
  };

  const setpageViewDrp = (e) => {
    currentPageViewCount = e;
    setCurrentPage(1);
    currentPagevalue = 1;
    setPageView(e);
    setIsDisableNext(false);
    setisDisablePrev(false);
    if (localStorage.getItem("UserRole") === "RDocsCustomerAdmin") {
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", localStorage.getItem("Companyname"))
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", localStorage.getItem("Companyname"));
   } else if (localStorage.getItem("UserRole") === "RDocsSupportAdmin") {
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value, "", "", "", "", "", companySearch)
      : AutoLockPendingRequest(selectedRequest.current.value, "", "", "", "", "", companySearch);
   }else {
    pendingRequestAccessTabFlag === "L3"
      ? pendingRequestAccess(selectedRequest.current.value)
      : AutoLockPendingRequest(selectedRequest.current.value);
   }
  };
  const handlependingRequestAccessChange = () => {
    const selectedValue = selectedRequest.current.value;
    if (selectedValue == languageTranslations.UI_MyRequests) {
      setpendingRequestAccessButtonHide(true);
      setIsShowTuneIcon(false);
      setCompanySearch("");
      setOwnerSearch("");
      setShowCompanyWhenApply("");
      setShowOwnerWhenApply("");
      
    }
    else {
      setpendingRequestAccessButtonHide(false);
      setIsShowTuneIcon(true);
      setCompanySearch(companySearch);
      setOwnerSearch(ownerSearch);
      if( localStorage.getItem("UserRole") === "RDocsSupportAdmin"){
       setShowCompanyWhenApply(companySearch);
      }else{
        setShowCompanyWhenApply("");
      }

    }
  };
  const handlependingRequestAIChange = () => {
    const selectedValue = selectedRequest.current.value;
    if (selectedValue == languageTranslations.UI_MyRequests) {
      setpendingRequestAIButtonHide(true);
      setIsShowTuneIcon(false);
       setCompanySearch("");
      setOwnerSearch("");
      setShowCompanyWhenApply("");
      setShowOwnerWhenApply("");
    }
    else {
      setpendingRequestAIButtonHide(false);
      setIsShowTuneIcon(true);

    }
    // Additional logic based on the selected value
  };
  return (
    <>
      <Alert alertType={alertType} alertMsg={alertMsg} className="alerthist" />
      {openLoader ? (
        <LoadingSpinner
          className={openLoaderSearch ? "backgroundTransprent" : undefined}
        />
      ) : null}
      {isOpenNotes && (
        <OpenNotes
          openNotesClose={handleOpenNotesClose}
          onClickContinue={
            pendingRequestAccessTabFlag === "L3"
              ? handleContinue
              : handleContinueAutoLock
          }
          continueText={languageTranslations.continueText}
          rdocsLevel={pendingRequestAccessTabFlag === "AI" ? rdocsLevel : ""}
        />
      )}
      <div className="tab-pane fade" id="messages" style={{ overflow: 'hidden' }}>
        <div className="card-header card-headercustome px-2">
          <div className="row gx-1 d-flex align-items-center flex-wrap justify-content-between my-2 pt-2 ms-1 ">
            <div className=" d-flex align-items-center resflex-wrap pe-0" style={{ marginTop: "-10px" }}>
              <input className="res-controls SearchFiels"
                type="text"
                ref={documentIDRef}
                // name="documentIdInput"
                // autoComplete="none"
                //value={!documentIDRef ? documentIDRef.current.value : ""}
                // title={documentIdInput}
                placeholder={languageTranslations.docID}
                style={{
                  width: "300px",
                  marginLeft: "-12px",
                  fontWeight: "500",
                }}
              // onChange={(e) => setDocumentIdInput(e.target.value)}
              />
              <input className="res-controls SearchFiels"
                type="text"
                ref={subjectRef}
                // name="documentIdInput"
                // autoComplete="none"
                // value={subjectInput}
                // title={subjectInput}
                placeholder={languageTranslations.subject}
              //value={!subjectRef ? subjectRef.current.value : ""}
              // style={{ width: "180px", marginLeft: "13px", fontWeight: "500" }}
              //onChange={(e) => setSubjectInput(e.target.value)}
              />
              {(pendingRequestAccessButtonHide == false && pendingRequestAIButtonHide == false) ?
                <input
                  type="text"
                  className="res-controls SearchFiels"
                  ref={receipentRef}
                  // name="documentIdInput"
                  // autoComplete="none"
                  // value={receipentInput}
                  // title={receipentInput}
                  placeholder={languageTranslations.readerEmail}
                //value={!receipentRef ? receipentRef.current.value : ""}
                // style={{ width: "180px", marginLeft: "13px", fontWeight: "500" }}
                //onChange={(e) => setRecepientInput(e.target.value)}
                /> :
                <input
                  type="text"
                  className="res-controls SearchFiels"
                  ref={documentNameRef}
                  // name="documentIdInput"
                  // autoComplete="none"
                  // value={receipentInput}
                  // title={receipentInput}
                  placeholder={languageTranslations.UI_DocumentName}
                //value={!receipentRef ? receipentRef.current.value : ""}
                // style={{ width: "180px", marginLeft: "13px", fontWeight: "500" }}
                //onChange={(e) => setRecepientInput(e.target.value)}
                />
              }
              {pendingRequestAccessTabFlag === "L3" && (
                <div className="SearchFiels-select">
                  <select
                    className="form-select form-control res-controls custom-inputBorder access-request"
                    name="documentIdInput"
                    ref={selectedRequest}
                    onChange={handlependingRequestAccessChange}
                  //value={!selectedRequest ? selectedRequest.current.value : ""}
                  //</div>onChange={(e) => setAccessControlDrp(e.target.value)}
                  >
                    <option value="Pending">
                      {languageTranslations.pendingRequest}
                    </option>
                    <option value="Approved">
                      {languageTranslations.Approved}
                    </option>
                    <option value="Declined">
                      {languageTranslations.Declined}
                    </option>
                    <option value="My Requests">
                      {languageTranslations.UI_MyRequests}
                    </option>
                  </select>
                </div>
              )}
              {pendingRequestAccessTabFlag === "AI" && (
                <div className="SearchFiels-select ">
                  <select
                    className="form-select form-control res-controls custom-inputBorder access-request"
                    name="documentIdInput"
                    ref={selectedRequest}
                    onChange={handlependingRequestAIChange}
                  //value={!selectedRequest ? selectedRequest.current.value : ""}
                  //</div>onChange={(e) => setAccessControlDrp(e.target.value)}
                  >
                    <option value="Pending">
                      {languageTranslations.pendingRequest}
                    </option>
                    <option value="Approved">{languageTranslations.UI_Overridden}</option>
                    <option value="Declined">{languageTranslations.UI_Rejected}</option>
                    <option value="My Requests">{languageTranslations.UI_MyRequests}</option>
                  </select>
                </div>
              )}
             {localStorage.getItem("UserRole") !== "RDocsUser" && isShowTuneIcon && (
                  <span
                    className="material-icons ms-2"
                    id="supportAdmSortButton"
                    onClick={onClickSearchFilter}
                    style={{ cursor: "pointer", fontSize: '40px' }}
                  >
                    tune
                  </span>
                )}
                      {searchFilterPopup && (
                    <div className={`${localStorage.getItem("UserRole") === "RDocsSupportAdmin" ? "SuporadminPopupfilter" : "CustomeradminPopupfilter"} popup`}>                          <div className="d-flex justify-content-between">
                            <label
                              className="form-label mb-0"
                              style={{ fontSize: "15px" }}>
                              {languageTranslations.UI_OwnwerSearch}
                            </label>
                            <button
                              type="button"
                              className="btn btn-outline-danger Readerclose modalclose download advanced-close"
                               onClick={() => handleCloseModalSearch()}
                              >
                              <span className="material-icons font-20">
                                highlight_off
                              </span>
                            </button>
                          </div>

                          <div>
                            <input
                              className="res-controls"
                              type="text"
                              autoComplete="none"
                              style={{ width: "300px", marginTop: "3px" }}
                              value={ownerSearch}
                              onChange={(e) => setOwnerSearch(e.target.value)}
                            />
                          </div>
                          {localStorage.getItem("UserRole") === "RDocsSupportAdmin" && (
                            <>
                          <div style={{ marginTop: "6px", fontSize: "15px" }}>
                            {languageTranslations.UI_CompanySearch}
                          </div>
                          <input
                            type="text"
                            name="documentIdInput"
                            autoComplete="none"
                            // ref={companySearchRef}
                            value={companySearch}
                            onChange={(e) => setCompanySearch(e.target.value)}
                            style={{ width: "300px", marginTop: "5px" }}
                          />
                          </>
                           )}
                          <div style={{ textAlign: "center" }}>
                            <input
                              type="button"
                              value="Apply"
                              className="ApplyBtn"
                               onClick={handleSearchApply} 
                            />
                            <input
                              type="button"
                              value="Clear"
                              className="ClearBtn"
                               onClick={handleSearchClear} 
                            />
                          </div>
                        </div>
                        
                      )}


              <div className="d-flex align-items-center justify-content-end res-controls" style={{ marginRight: "-34px" }}>
                
                <span
                  className="material-icons searchHistory"
                  onClick={onClickSearchHandler}
                  style={{ cursor: "pointer" }}
                >
                  search
                </span>
                <span
                  className="material-icons cancelHistory"
                  id="clearFiltersButton"
                  onClick={onClearSearchHandler}
                  style={{ cursor: "pointer" }}
                >
                  block
                </span>
               
               
                      
              </div>
              

              {(pendingRequestAccessTabFlag === "L3" && pendingRequestAccessButtonHide == false) && (
                <div className="d-flex ms-6 text-center res-controls">
                  {(requestStatus === "Pending" ||
                    requestStatus === "Declined") && (
                      <button
                        className={"approve buttonRestrct"}
                        data-bs-toggle="modal"
                        data-bs-target="#myModal"
                        onClick={() =>
                          onHandlerApproveDeclineRequest(
                            "Approved",
                            selectedRequest.current.value
                          )
                        }
                        title={languageTranslations.ApproveBtnText}
                      >
                        {languageTranslations.ApproveBtnText}
                      </button>
                    )}
                  {(requestStatus === "Pending" ||
                    requestStatus === "Approved") && (
                      <button
                        className={" decline buttonRestrct ms-2"}
                        data-bs-toggle="modal"
                        data-bs-target="#myModal"
                        onClick={() =>
                          onHandlerApproveDeclineRequest(
                            "Declined",
                            selectedRequest.current.value
                          )
                        }
                        title={languageTranslations.DeclineBtnText}
                      >
                        {languageTranslations.DeclineBtnText}
                      </button>
                    )}
                </div>
              )}
              {(pendingRequestAccessTabFlag === "AI" && pendingRequestAIButtonHide == false) && (
                <div className="d-flex ms-6 text-center res-controls">
                  {(requestStatus === "Pending" ||
                    requestStatus === "Declined") && (
                      <button
                        className={"approve buttonRestrct "}
                        data-bs-toggle="modal"
                        data-bs-target="#myModal"
                        onClick={() =>
                          onHandlerApproveDeclineRequestAutoLock(
                            "Approved",
                            selectedRequest.current.value
                          )
                        }
                        title={languageTranslations.UI_Override}
                      >
                        {languageTranslations.UI_Override}
                      </button>
                    )}
                  {(requestStatus === "Pending" ||
                    requestStatus === "Approved") && (
                      <button
                        className={"decline ms-2 buttonRestrct"}
                        data-bs-toggle="modal"
                        data-bs-target="#myModal"
                        onClick={() =>
                          onHandlerApproveDeclineRequestAutoLock(
                            "Declined",
                            selectedRequest.current.value
                          )
                        }
                        title={languageTranslations.UI_Reject}
                      >
                        {/* {languageTranslations.DeclineBtnText} */}
                        {languageTranslations.UI_Reject}
                      </button>
                    )}
                </div>
              )}
            </div>
             <div>
                      
                                          </div>
                                          <div
                                            className="mt-2"
                                            style={{
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: "space-between",
                                              paddingRight: "0px",
                                              paddingLeft: "0px",
                                            }}>
                                            <div
                                              className={"col-sm-4 col-lg-4 d-lg-flex"}>
                                              {showOwnerCompany && showOwnerWhenApply && (
                                                <div
                                                  className="cancelOwnerText"
                                                  title={showOwnerWhenApply}>
                                                  {showOwnerWhenApply && (
                                                    <span>
                                                      {languageTranslations.UI_OwnwerSearch}:{" "}
                                                    </span>
                                                  )}
                                                  {showOwnerWhenApply}
                                                  {showOwnerWhenApply && (
                                                    <AiOutlineCloseCircle
                                                      onClick={clearOwnerSearch}
                                                      className="cancelsmalicon"
                                                    />
                                                  )}
                                                </div>
                                              )}
                                              {showCompanyWhenApply &&  (
                                                <div
                                                  className="cancelOwnerText"
                                                  style={{ marginLeft: "2px" }}
                                                  title={showCompanyWhenApply}>
                                                  {showCompanyWhenApply && (
                                                    <span>
                                                      {languageTranslations.UI_CompanySearch}:{" "}
                                                    </span>
                                                  )}
                                                  {showCompanyWhenApply}
                                                  {showCompanyWhenApply && (
                                                    <AiOutlineCloseCircle
                                                      onClick={clearCompanySearch}
                                                      className="cancelsmalicon"
                                                    />
                                                  )}
                                                </div>
                                              )}
                                          
                                            </div>
                      

                                          </div>
          </div>
        </div>
        <div className="row w-100" style={{ marginLeft: "1px" }}>
          <div className="col-md2 left-section px-0">
            <nav id="sidebarMenu" className="sidebar">
              <div className="position-sticky">
                <ul className="nav flex-column folder-list nav-pills-custom me-2">
                  <li
                    className={
                      pendingRequestAccessTabFlag === "L3"
                        ? "nav-item active"
                        : "nav-item "
                    }
                  >
                    {/* <span className="material-icons ms-2 font-20">folder</span>
                    <span className="br-nav">|</span> */}
                    <a
                      className={
                        pendingRequestAccessTabFlag === "L3"
                          ? "nav-link ps-2 active w-100 tab-style"
                          : "nav-link ps-2 w-100 tab-style"
                      }
                      href="#"
                      contentEditable="false"
                      suppressContentEditableWarning={true}
                      onClick={onHandleL3DocAccess}
                    >
                      <img
                        className="me-2 ms-1" id="black-icon"
                        src={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACAAgMAAAC+UIlYAAAAAXNSR0IB2cksfwAAAAlwSFlzAAAATwAAAE8BY4r91wAAAAxQTFRFAAAABAkhBAkgBAoiALXBcgAAAAR0Uk5TAP8zczBsF8EAAAGkSURBVHic7dfBVcMwDAZg5/F85OgRGKF3dQMdbOiBIRgBhug+LME+kCa1JUvOD+XlVl3qvny1HNuR0xBCiMWJGFr4gBBgBDICBQJCgBHICBQICAFGICNQICAExHJcY6rAXlvCAt1/TvIbOwOICBACnABQOVxwRIDPAOQIQPlAgBEQk+mDMiFACLQcA9AmcwQIgbpgI1BzDMERAbWbPZARaPGJQEagQED/BnwHtwHuF6cDl51y2ABdKTSA7SbTwFTTDtS9mgaAbMXWwKnYClwyLCdycgEvnZO6DwnWK6wGIcHad1aDEODlemH+/HLA/MuHufEuRynAkvungqlRGsCxByqmQpN4b7DhgdqZBs4YEMgapB0AaxBvBqXsDB7n1tsGiLplQaozMgBLc0+wPg60E8gapB3AswZnA4oGpQIVbaIG4YGaog5NDNc83RV4j/+r3DAHB9Se5TSYIiY/DVjXaFwGl12Z6+424NTu/ckFsJjj48D7w/G3E+eaQ2ToQDYd9Ocm9R2Yo1nfowPmGrUN+riDX4NpG1C3Nia61TeRA3gt5vANOigJbNrU9pEAAAAASUVORK5CYII="}
                        alt="L3 Document"
                        height="18px"
                      />
                      <img
                        className="me-2 ms-1" id="red-icon"
                        src={"assets/img/icons/confidential-Red.png"}
                        alt="L3 Document"
                        height="16px"
                      />
                      {languageTranslations.UI_L3DocumentAcess}
                    </a>
                  </li>
                  <li style={{ borderBottom: 'none' }}
                    className={
                      pendingRequestAccessTabFlag === "AI"
                        ? "nav-item active"
                        : "nav-item "
                    }
                  >
                    {/* <span className="material-icons ms-2 font-20">folder</span>
                    <span className="br-nav">|</span> */}
                    <a
                      className={
                        pendingRequestAccessTabFlag === "AI"
                          ? "nav-link w-100 ps-2 active tab-style"
                          : "nav-link w-100 ps-2 tab-style"
                      }
                      href="#"
                      contentEditable="false"
                      suppressContentEditableWarning={true}
                      onClick={onHandleAIAutoLockAccess}                    >
                      <img
                        className="me-2 ms-1" id="ai-black-icon"
                        src={"data:image/png;base64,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"}
                        alt="AI Auto Lock"
                        height="20px"
                      />
                      <img
                        className="me-2 ms-1" id="ai-red-icon"
                        src={"assets/img/icons/AIAuto-LockFillRed.png"}
                        alt="L3 Document"
                        height="20px"
                      />
                      {languageTranslations.UI_AIAutoLockAccess}
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="col-md10 px-0">
            {pendingRequestAccessTabFlag === "L3" && (
              <PendingRequestTable
                language={languageTranslations}
                dateFormatValueUpper={dateFormatValueUpper}
                selectAll={selectAll}
                onPageViewDropDown={setpageViewDrp}
                orgLstPendingRequestAccess={orgLstPendingRequestAccess}
                noRecordsFoundPendingAccess={noRecordsFoundPendingAccess}
                paginationAttributes={paginationAttributes}
                onPageChange={onPageChange}
                onNextClick={onNextClick}
                onPrevClick={onPrevClick}
                totalPages={totalPagesCount}
                pageView={languageTranslations.pageView}
                isClear={isClear}
                selectedOption={searchClickEventFiredForpendingRequestAccess}
                openClickL3Access={openClickL3Access}
                ref={selectedRef}
              />
            )}
            {pendingRequestAccessTabFlag === "AI" && (
              <AIAutoLockPendingReqTable
                orgAutoLockLstPendingRequestAccess={
                  orgAutoLockLstPendingRequestAccess
                }
                noRecordsFoundPendingAccess={noRecordsFoundPendingAccess}
                language={languageTranslations}
                dateFormatValueUpper={dateFormatValueUpper}
                paginationAttributes={paginationAttributes}
                onPageChange={onPageChange}
                onNextClick={onNextClick}
                onPrevClick={onPrevClick}
                onOpenClick={onOpenClick}
                totalPages={totalPagesCount}
                selectAllAI={selectAllAI}
                pageView={languageTranslations.pageView}
                isClear={isClear}
                selectedOption={searchClickEventFiredForpendingRequestAccess}
                onPageViewDropDown={setpageViewDrp}
                ref={selectedRequestAI}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
