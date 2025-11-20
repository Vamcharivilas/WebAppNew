import React from 'react';
import {  NavLink  } from "react-router-dom";
import './Header.css';

function HeaderWithMobileDesign() {
   
    return (
        <main className="main" id="top">
  
  <nav className="navbar navbar-expand-lg navbar-light fixed-top py-3 shadow"
          data-navbar-on-scroll="data-navbar-on-scroll" style={{'backgroundColor': 'rgb(255, 255, 255)'}}>
          <div className="container-fluid  res-container-fluid">
             <a className="navbar-brand" href="/send">
             <img className="img-fluid logo-img" src="assets/img/RDocsTitle.png" alt="" />
             </a>
             <button className="navbar-toggler collapsed" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
             <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto ms-lg-4 ms-xl-7 border-bottom border-lg-bottom-0 pt-2 pt-lg-0 ">
                   <li className="nav-item">
                   {/*  pading  */}
                      <NavLink className="nav-link  res-px0"  aria-current="page"
                       to="/send">    
                      Send</NavLink>
                   </li>
                   <li className="nav-item">
                      <NavLink className="nav-link fw-medium ps-4 res-px0 " aria-current="page"
                         to="/create" >
                      Create</NavLink>
                   </li>
                   <li className="nav-item">
                    <NavLink className="nav-link fw-medium ps-4"  to="/history">
                    History</NavLink>
                   </li>
                </ul>
                <form className="d-flex py-3 res-pt0 py-lg-0 dropdown res-form">
                   <ul
                      className="navbar-nav ms-auto resme-auto ms-lg-4 ms-xl-11 justify-content-end  pt-2 pt-lg-0">
                      <li className="nav-item me-3 mb-3 mb-lg-0">
                         <a className="nav-link fw-bold d-flex align-items-center" aria-current="page" >
                         <img className="img-fluid user me-2" src="assets/img/icons/user.png" height="" alt="" />
                        {localStorage.getItem('UserName')}
                         </a>
                      </li>
                      <li className="nav-item">
                         <a className="fw-bold btn-outline-secondary btn  px-3 shadow d-flex align-items-center res-btn" href="/">
                         <span className="material-icons me-2">
                         logout
                         </span> Logout</a>
                      </li>
                   </ul>
                </form>
             </div>
          </div>
       </nav>
  
  
     </main>
    );
  }

  export default HeaderWithMobileDesign;
