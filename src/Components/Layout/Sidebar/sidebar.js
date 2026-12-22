import React, { useState, useEffect } from "react";
import styles from "./sidebar.module.css";
import { Layout, Menu } from "antd";
import { Link } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { makeTabDisable } from "../../../store/actions/ui-actions";

const Sidebar = ({ Links, ui }) => {
  // const state = useSelector((state) => state);
  // const { requestReducer, ui } = state;
  const { Sider } = Layout;
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const { ListOFWriteOff } = store.writeOffCases;
  // Sidebar renders inside Dashboard under App's "/NBASecurityAdmin/*" route,
  // so the base path is fixed (this was useRouteMatch().path under react-router v5).
  const path = "/NBASecurityAdmin";
  var parent, child;
  parent = localStorage.getItem("parent");
  child = localStorage.getItem("child");
  if (performance.navigation.type == performance.navigation.TYPE_RELOAD) {
    parent = localStorage.getItem("parent");
    child = localStorage.getItem("child");
  }
  // this use effect is for refreshing
  useEffect(() => {
    if (ui.activeEdit) {
      window.location.reload();
      localStorage.setItem("parent", "sub1");
      localStorage.setItem("child", "2");
    }
  }, [ui.activeEdit]);
  // this is use for active tab for indirect likns
  useEffect(() => {
    if (ui.activeTab) {
      localStorage.setItem("parent", "sub1");
      localStorage.setItem("child", "2");
    }
    console.log("At Sidebar: ", ui.activeTab);
  }, [ui.activeTab]);

  // useEffect(() => {
  //   console.log("call side bar again");
  // }, [localStorage.getItem("child")]);

  return (
    <Sider width={250} className={styles.sider}>
      <Menu
        mode="inline"
        defaultSelectedKeys={[child ? child : "1"]}
        // defaultOpenKeys={["sub1","sub2"]}
        // onSelect={(e) => {
        //   localStorage.setItem("parent", e.keyPath[1]);
        //   localStorage.setItem("child", e.keyPath[0]);
        // }}
        // change settings for tab
        defaultSelectedKeys={[
          localStorage.getItem("child") !== ""
            ? localStorage.getItem("child")
            : "1",
        ]}
        defaultOpenKeys={[
          localStorage.getItem("parent") !== ""
            ? localStorage.getItem("parent")
            : "sub1",
        ]}
        selectedKeys={ui.activeTab === true ? ["2"] : [localStorage.getItem("child")]}
        onSelect={(e) => {
          if (e.key !== "2") {
            console.log("make tab disable");
            dispatch(makeTabDisable());
          }

          localStorage.setItem("parent", e.keyPath[1]);
          localStorage.setItem("child", e.keyPath[0]);
        }}
        // style={{ height: "100%", border: "none!important" }}
        className={styles["siderHeight"]}
        // antd v5+ menu items (was <SubMenu>/<Menu.Item> children)
        items={
          Links.length > 0
            ? Links.map((item, index) => ({
                key: `sub${index + 1}`,
                icon: <i className={`${item.icon}`}></i>,
                label: `${item.menuName}`,
                className: styles.menuMainItem,
                children: item
                  ? item.subMenu.map((nestedItem) => ({
                      key: String(nestedItem.key),
                      label: (
                        <Link
                          to={`${path}${nestedItem.link}`}
                          className={styles.noLinkStyles}
                        >
                          {nestedItem.name}
                        </Link>
                      ),
                    }))
                  : null,
              }))
            : []
        }
      />
    </Sider>
  );
};

export default Sidebar;
