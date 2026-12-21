import React from "react";
import styles from "./Error.module.css";

const NotFound = () => (
  <div className="user-select">
        <div className="user-select-content-container NotFound-PAGE">
          <div 
          className={`${"heading-main h-xl fw-bold "} ${styles["ErrorHeight"]}`} 
          // style={{
          //   textAlign: "center",
          //   marginTop: "100px"
          // }}
          >
              <p className={`${"p-0"} ${styles["Errorfont"]}`} 
              // style = {
              //   {fontSize: "44px",
              //   margin: "0",
              //   fontWeight: "bold"}}
                >Error 404</p>
              <p className={`${"p-0"} ${styles["ErrorClr"]}`} 
              // style = {
              //   {fontSize: "21px",
              //   color: "#000"}}
                >This page could not be found</p>
          </div>
        </div>

    {/* <Link to="/">Go Home</Link> */}
  </div>
);

export default NotFound;
