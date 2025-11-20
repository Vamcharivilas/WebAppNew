import React from "react";

export const AppContext = {
    // --- stag start ---
    //RCapMFAAndPasswordPolicyUrl:"http://localhost:4200",
     RCapMFAAndPasswordPolicyUrl: "https://rcapmfa.s1.rpost.info",
     RCapAuthenticationUrl: "https://rcap.sgrpd.rpost.info/",
     ClientId: "D59EAE37-810E-4084-B333-FC0BA0F16DEE",
     RCapMFAandPasswordUrl: "https://auth.s1.rpost.info/api/v1",
     RCapLogoutUrl:"https://rcap.s1.rpost.info/",
     REACT_APP_RportalUrl: "https://rportalsuite.s1.rpost.info/UserContactManagement/MFAStartup",
     REACT_APP_RportalOTPUrl: "https://rportalsuite.s1.rpost.info/UserContactManagement/MFAEmailandmobile",
     IsMFAandPasswordEnabled: true,
     IsReaderStatsEnabled: true,
    // --- stag end ---
    FileSizeCreate: 25,
    FileSizeSend: 20,
    FileNameLength: 200,
    ErrorCodeForMobileNotProvided: "RCAP-1061",
    ErrorCodeForMobileNotVerified: "RCAP-1060",
    ErrorCodeForAutoLock: "RCAP-1049",
    ErrorCodeForPwdFailed: "RCAP-1056",
    IsMFAandPasswordEnabled: true,
    IsReaderStatsEnabled: true,
    ContentSecurity:true,
    // --- prod start ---
    //RCapMFAAndPasswordPolicyUrl:"https://rcapmfa.r1.rpost.net",
    //RCapAuthenticationUrl:"https://rcap.rdocs.io/",
    //ClientId:"38A84967-DED5-4FF3-88E4-E9929CD694AD",
    //RCapMFAandPasswordUrl: "https://auth.r1.rpost.net/api/v1",
    //RCapLogoutUrl:"https://rcap.r1.rpost.net/",
    //REACT_APP_RportalUrl:"https://irsuite.r1.rpost.net/UserContactManagement/MFAStartup",
    //REACT_APP_RportalOTPUrl:"https://irsuite.r1.rpost.net/UserContactManagement/MFAEmailandmobile"
    // --- prod end ---
};