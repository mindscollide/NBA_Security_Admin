import React, { useState,useEffect } from "react";
import { Typography, Space } from "antd";
import { PlusOutlined as AddIcon } from "@ant-design/icons";
import { SearchOutlined as Search } from "@ant-design/icons";
import { EditOutlined as Edit } from "@ant-design/icons";
import { HistoryOutlined as Restore } from "@ant-design/icons";
import styles from "../systemAdmin.module.css";
import {
  SelectBox,
  Button,
  Table,
  GroupedButtons,
  Modal,
  StartToEndDate,
  TextField,
  Notification
} from "../../../../Components/Elements";
import { useDispatch, useSelector } from "react-redux";

import { Row, Col } from "antd";
const ApprovalFlow = () => {
  const { Title ,Text} = Typography;
  const dispatch = useDispatch();
  const state = useSelector((state) => state);
  const [open, setOpen] = useState({
    flag: false,
    message: "",
  });
 
  const [State, setState] = useState({
    Id:'',
    ApprovalFlowName: "",
    ApprovalFlowDescription: "",
  });
  // 
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };
  const handleChange = (e) => {
    setState({
      ...State,
    [e.target.name]: e.target.value,
    })
  };
 
  const columns = [
    {
      title: "Action By",
      dataIndex: "ActionBy",
      key: "ActionBy",
      align: "center",
      width: "20%",
    },
    {
      title: "Action",
      dataIndex: "Action",
      key: "Action",
      align: "center",
      width: "20%",
    },
    {
      title: "Action On",
      dataIndex: "ActionOn",
      key: "ActionOn",
      align: "center",
      width: "15%",
    },
    {
      title: "Description",
      dataIndex: "Description",
      key: "Description",
      align: "center",
      width: "30%",
    },
    {
      title: "View Details",
      dataIndex: "Action",
      key: "Action",
      align: "center",
      width: "15%",
      render: (text, record) => {
        return (
          <div
            onClick={() => showModal()}
            // style={{ cursor: "pointer" }}
            className={ `${"icon-edit-list icon-size-one beachGreen"} ${styles["Onlycursor"]}`}
          ></div>
        );
      },
    },
  ];
  //   rows and column for modal starts
  const columnsForModal = [
    {
      title: "Account Number",
      dataIndex: "Fullname",
      key: "Fullname",
      align: "center",
    },
    {
      title: "Field Name",
      dataIndex: "approvalFlowPriority",
      key: "approvalFlowPriority",
      align: "center",
    },
    {
      title: "Previous Value",
      dataIndex: "delete",
      key: "delete",
      align: "center",
    },
    {
      title: "Updated Value",
      dataIndex: "delete",
      key: "delete",
      align: "center",
     
    },
  ];
  return (
    <>
      <Title level={3}>Audit Trail</Title>
      <Row gutter={[8, 8]}>
        <Col xl={4} lg={4} sm={24}>
          <TextField
            name={"WofCode"}
            fullWidth
            label="Wof Code"
            size="small"
            change={handleChange}
            value={State.ApprovalFlowName}
          />
        </Col>
        <Col xl={4} lg={4} sm={24}>
          <TextField
            fullWidth
            name={"MysisCustomerCode"}
            label="Mysis Customer Code"
            size="small"
            change={handleChange}
            value={State.ApprovalFlowDescription}
          />
        </Col>
        <Col xl={4} lg={4} sm={24}>
          <TextField
            fullWidth
            name={"BorrowerNPLCode"}
            label="Borrower NPL Code"
            size="small"
            change={handleChange}
            value={State.ApprovalFlowDescription}
          />
        </Col>
        <Col xl={8} lg={8} sm={24}>
          <TextField
            fullWidth
            name={"ActionBy"}
            label="Action By"
            size="small"
            change={handleChange}
            value={State.ApprovalFlowDescription}
          />
        </Col>
        <Col xl={4} lg={4} sm={24}>
        <SelectBox 
          label="Select Action"
          // change={handleUser}
          // option={remainingUserList}
          // value={updateApprovalFlowForEdit.UserID}
          name="RemainingUser"
          propertyName={"Fullname"}
           />
        </Col>
      
        <Col xl={8} lg={8} sm={24}>
                <StartToEndDate
                  // change={datehandler}
                  label={"Action On"}
                  width="100%!important"
                  size="large"
                  // startvalue={form.DateFrom!==null && form.DateFrom!==""? DateDisplayFormat(form.DateFrom):''}
                  // endvalue={form.DateTO!==null && form.DateFrom!=="" ?DateDisplayFormat(form.DateTO):''}
                  DateRange={true}
                />
              </Col>
        <Col xl={4} lg={4} sm={24}>
        <Button
          text="Search"
          icon={<Search />}
          applyClass="btnDarkSolid"
          size="small"
          // click={()=>dispatch(SearchApprovalFlow(State.ApprovalFlowName,State.ApprovalFlowDescription))}
        />
        </Col>
        <Col xl={4} lg={4} sm={24}>
        <Button
          text="Reset"
          icon={<Restore />}
          applyClass="btnDarkSolid"
          size="small"
        />
        </Col>
        <Col className={styles["mtop"]} xl={24} lg={22} sm={24}>
          <Table rows={[{name:"adssada"}]} columns={columns} scroll={{ x: "max-content" }} />
        </Col>
      </Row>
      <Modal
        modalTitle={<b>Audit Detail</b>}
        closeModal={handleCancel}
        modalState={isModalVisible}
        width={800}
        padding="5"
      >
        {/* this data will be pass to modal when Add Approval btn will be clicked */}
        
        {isModalVisible && (
          <>
            <div
              // display="flex"
              // justifyContent="center"
              // style={{ padding: "10px" }}
              className={styles["Boxdisplay"]}
            >
              <Row gutter={[16, 16]}>
              <Col className={styles["mtop"]} xl={12} lg={12} sm={24}>
              <Text className={styles["containerWidth"]}>Action By</Text>
                </Col>
                <Col className={styles["mtop"]} xl={12} lg={12} sm={24}>
              <Text className={styles["containerWidth"]}>Action On</Text>
                </Col>
                <Col className={styles["mtop"]} xl={12} lg={12} sm={24}>
              <Text className={styles["containerWidth"]}>Description</Text>
                </Col>
             
                <Col className={styles["mtop"]} xl={24} lg={24} sm={24}>
                  <Table
                    rows={[]}
                    columns={columnsForModal}
                    pagination={false}
                    scroll={{ x: "max-content" }}
                  />
                </Col>
              </Row>
            </div>
            <div className={styles["marginTp"]} />
          </>
        )}
      </Modal>
       <Notification setOpen={setOpen} open={open.flag} message={open.message} />
    </>
  );
};

export default ApprovalFlow;
