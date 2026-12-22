import React, { useRef, useState, useEffect } from "react";
import styles from "./style.module.css";
import { Input, Typography } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { Button, Loader, Notification } from "../../../Components/Elements";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { signIn } from "../../../store/actions/auth-actions";
import Helper from "../../../Common/Functions/history_logout";

import { Row, Col } from "antd";
import MaxWidthContainer from "../../../Components/Elements/MaxWidthContainer/max-width-container";
const Login = () => {
  const state = useSelector((state) => state);
  const UserIDInput = useRef(null);
  const dispatch = useDispatch();
  const { auth, ui } = state;
  const { Title } = Typography;
  const navigate = useNavigate();
  Helper.navigate = navigate;
  const [credentials, setCredentials] = useState({
    UserName: "",
    Password: "",
    fakePassword: "",
  });
  const [open, setOpen] = useState({
    open: false,
    message: "",
  });
  const setCredentialHandler = (e) => {
    if (e.target.name === "Password") {
      let numChars = e.target.value;
      let showText = "";
      for (let i = 0; i < numChars.length; i++) {
        showText += "•";
      }
      setCredentials({
        ...credentials,
        [e.target.name]: e.target.value,
        ["fakePassword"]: showText,
      });
    } else {
      setCredentials({ ...credentials, [e.target.name]: e.target.value });
    }
  };

  const validateHandler = (e) => {
    e.preventDefault();
    if (credentials.UserName === "" || credentials.Password === "") {
      setOpen({
        ...open,
        open: true,
        message: "Please Enter All Credentials",
      });
    } else {
      dispatch(signIn(credentials, navigate));
    }
  };


  useEffect(() => {
    document.body.className = "login-page";
    return () => {
      document.body.className = "";
    };
  }, [credentials]);
  useEffect(() => {
    if (ui.SomeThingWentWrong === true) {
      console.log("somthing", ui.SomeThingWentWrong);
      setOpen({
        ...open,
        open: true,
        message:
          "Unable to connect to server please check your connection or contact support",
      });
    }
  }, [ui.SomeThingWentWrong]);
  useEffect(() => {
    if (UserIDInput.current) {
      UserIDInput.current.focus();
    }
  }, [UserIDInput]);
  useEffect(() => {
    // console.log(ui.SessionExpeireResponseMessage);
    if (
      auth.SessionExpeireResponseMessage !== "" &&
      auth.SessionExpeireResponseMessage !== undefined
    ) {
      console.log("hi", ui.SessionExpeireResponseMessage);
      setOpen({
        ...open,
        open: true,
        message: auth.SessionExpeireResponseMessage,
      });
    } else {
      setOpen({
        ...open,
        open: false,
        message: "",
      });
    }
  }, [auth.SessionExpeireResponseMessage]);

  return (
    <MaxWidthContainer>
      <form onSubmit={(e) => validateHandler(e)}>
        <div className={styles["boxdisplay"]}>
          {/* MUI Grid containers were width:100% (plus the gutter); a Row in this
              flex box would otherwise shrink to its content. */}
          <Row className="mui-spacing-5" gutter={[40, 0]} style={{ width: "calc(100% + 40px)" }}>
            <Col xl={12} lg={12} sm={24}></Col>
            <Col xl={12} lg={12} sm={24} align="right">
              <div className={styles.loginBody}>
                <Title
                  level={3}
                  className={styles["loginTitle"]}
                >
                  Non Banking Assets
                </Title>
                <div className={styles["mttop"]} />
                <Title level={5} className={styles["titleID"]}>
                  User ID
                </Title>

                <Input
                  name="UserName"
                  size="large"
                  placeholder="User ID"
                  prefix={<UserOutlined />}
                  onChange={setCredentialHandler}
                  value={credentials.UserName}
                  ref={UserIDInput}
                  autoComplete="off"
                />
                <div className={styles["marTop"]} />
                <Title level={5} className={styles["titleID"]}>
                  Password
                </Title>
                <Input
                  // type="password"
                  name="Password"
                  size="large"
                  placeholder="password"
                  onChange={setCredentialHandler}
                  // value={credentials.Password}
                  // autoComplete="off"
                  // value={credentials.fakePassword}
                  autoComplete="off"
                  // style={{
                  //   webkitTextSecurity: "disc",
                  // }}
                  className={styles["websecurity"]}
                  type="text"
                />

                {!auth.isLoggedIn && auth.ResponseMessage !== "" ? (
                  <div align="center">
                    <div className={styles.error + " " + styles.fade}>
                      {auth.ResponseMessage}
                    </div>
                  </div>
                ) : null}

                <div className={styles["marginT"]} />
                <div
                  // align="center"
                  // display="flex"
                  // justifyContent="space-evenly"
                  className={styles["Boxdiv"]}
                >
                  <Button
                    applyClass="btnBorderStyled"
                    text="Login"
                    endIcon={<i className="icon-login icon-size-one"></i>}
                    type="submit"
                  />
                  {/* <Link to="/Signup">
                  <Button applyClass="btnBorderStyledRedSignup" text="Signup" />
                </Link> */}
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </form>
      <Notification setOpen={setOpen} open={open.open} message={open.message} />
      {auth.Loading ? <Loader /> : null}
    </MaxWidthContainer>
  );
};

export default Login;
