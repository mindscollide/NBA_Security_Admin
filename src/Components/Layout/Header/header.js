import React, { useEffect } from "react";
import { Layout, Typography, Tooltip, Badge } from "antd";
import { BellOutlined } from "@ant-design/icons";
import UserImage from "../../../assets/images/user.png";
import Logo from "../../../assets/images/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "../../../store/actions/auth-actions";
import "./header.css";
import { useNavigate } from "react-router";
import Helper from "../../../Common/Functions/history_logout";
import { disableGoBack } from "../../../store/actions/ui-actions";
import {
  newRequestList,
  newRequestListCount,
} from "../../../store/actions/request-actions";
import { makeTabAvtive } from "../../../store/actions/ui-actions";

const Header = ({ Notification, title, UserDetails }) => {
  const navigate = useNavigate();
  const state = useSelector((state) => state);
  const dispatch = useDispatch();
  const { wofApprovals, requestReducer, ui } = state;
  const { Title } = Typography;
  const { Header } = Layout;
  const Details = JSON.parse(localStorage.getItem("UserDetails"));
  const role = parseInt(JSON.parse(localStorage.getItem("role")));
  const handleClick = (event) => {
    navigate("/NBASecurityAdmin/Admin/CreateEditRoles");
    localStorage.setItem("parent", "sub1");
    localStorage.setItem("child", "2");
    dispatch(makeTabAvtive());
    dispatch(newRequestList(Details.userID));
  };
  Helper.navigate = navigate;
  useEffect(() => {
    Helper.navigate = navigate;
  }, []);
  // The WOF getApprovalCount call that was here (FindApprovalCount, not on the
  // NBA backend) is removed, as in NBA_MAIN.

  useEffect(() => {
    // define increment counter part
    const tabsOpen = localStorage.getItem("tabsOpen");
    console.log("tabsOpen", tabsOpen);
    if (tabsOpen == null) {
      localStorage.setItem("tabsOpen", 1);
    } else {
      localStorage.setItem("tabsOpen", parseInt(tabsOpen) + parseInt(1));
    }

    // define decrement counter part
    window.onunload = function (e) {
      const newTabCount = localStorage.getItem("tabsOpen");
      if (newTabCount !== null) {
        localStorage.setItem("tabsOpen", newTabCount - 1);
      }
    };
    if (performance.navigation.type == performance.navigation.TYPE_RELOAD) {
      window.localStorage.isMySessionActive = "false";
    } else {
      const newTabCount2 = localStorage.getItem("tabsOpen");
      let value = localStorage.getItem("isMySessionActive");
      console.log("ali12345", value == "true", 3);
      if (value == "true" && value != undefined) {
        console.log("ali12345", value == "true", 3);
        if (newTabCount2 - 1 == 0) {
          dispatch(signOut(navigate));
          window.localStorage.isMySessionActive = "false";
        } else {
          window.localStorage.isMySessionActive = "false";
        }
      }
    }
  }, []);

  useEffect(() => {
    if (performance.navigation.type == performance.navigation.TYPE_RELOAD) {
      let UserDetails = JSON.parse(localStorage.getItem("UserDetails"));
      let data = UserDetails.userID;
      dispatch(newRequestListCount(data));
      dispatch(newRequestList(data));
    }
  }, []);
  return (
    <Header className="header">
      {/* logo */}
      <div className="inner-container">
        <div className="logo-container">
          <img src={Logo} alt="logo" />
        </div>
        {/* middle text */}
        <div className="heading-main-container">
          <Title level={3} className="heading-main">
            {title}
          </Title>
        </div>
        {/* its go back button  */}
        {ui.isGoBack && (
          <Tooltip placement="bottom" title="Back">
            <div className="logout-icon-section">
              <div
                onClick={() => {
                  window.history.back();
                  dispatch(disableGoBack());
                }}
              >
                <div className="logout-icon">
                  <i className="icon-arrow-left icon-size-one "></i>
                </div>
              </div>
            </div>
          </Tooltip>
        )}
        {/* its notification icon */}
        {/* {Notification !== null && Notification === true ? ( */}
        {/* <Tooltip placement="bottom" title="Notification">
          <div className="notify">
            <Badge
              badgeContent={wofApprovals.ApprovalsCount}
              // color="secondary"
              overlap="circular"
            >
              <NotificationsNoneIcon fontSize="large" className="noti-icon icon-size-one"/>
            </Badge>
          </div>
          </Tooltip> */}
        {/* // ) : null} */}
        {Notification !== null && Notification === true ? (
          <Tooltip placement="bottom" title="Notification">
            <div className="notify">
              <button
                type="button"
                className="notify-button"
                onClick={handleClick}
              >
                {/* MUI Badge color="secondary" was #f50057 */}
                <Badge count={requestReducer.userRequestCount} color="#f50057">
                  <BellOutlined className="noti-icon" />
                </Badge>
              </button>
            </div>
          </Tooltip>
        ) : null}
        {/* its logout button */}
        <Tooltip placement="bottom" title="Logout">
          <div className="logout-icon-section">
            <div onClick={() => dispatch(signOut(navigate))}>
              <div className="logout-icon">
                <i className="icon-login icon-size-one "></i>
              </div>
            </div>
          </div>
        </Tooltip>
        {/* its avatar */}
        <div className="action-container">
          <div className="avatar">
            <div className="user-name">
              <p>
                {Details.firstName ? Details.firstName : null}{" "}
                {Details.lastName ? Details.lastName : null}
              </p>
            </div>
            <div className="user-figure">
              <img src={UserImage} alt="user" className={"user-icon-header"} />
            </div>
          </div>
        </div>
      </div>
    </Header>
  );
};

export default Header;
