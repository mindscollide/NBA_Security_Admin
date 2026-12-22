import React, { useState,useEffect } from "react";
import { Typography } from "antd";
import { PlusOutlined as AddIcon } from "@ant-design/icons";
import { SearchOutlined as Search } from "@ant-design/icons";
import { EditOutlined as Edit } from "@ant-design/icons";
import { HistoryOutlined as Restore } from "@ant-design/icons";
import styles from "../setup.module.css";
import {
  Button,
  Table,
  GroupedButtons,
  Modal,
  TextField,
  Notification
} from "../../../../../Components/Elements";
import { useDispatch, useSelector } from "react-redux";
import {
  GetRejectionReason,
  AddRejectionReason,
  EditRejectionReason,
  DeleteRejectionReason,
  SearchRejectionReason,
  HideNotification} from '../../../../../store/actions/setup-forms-actions'
import { Row, Col } from "antd";
const RejectionReasons = () =>  {
    const { Title } = Typography;
    const dispatch = useDispatch();
    const state = useSelector((state) => state);
    const { setupForms } = state;
    const [actions, setAction] = useState({
      add: false,
      update: false,
      delete: false,
    });
    const [open, setOpen] = useState({
      flag: false,
      message: "",
    });
    const [rejectionReason, setrejectionReason] = useState({
      ID: null,
      WOFStatus: 4,
      Title: '',
    });
    const add = () => {
      if(rejectionReason.Title!==''){
        showModal();
        setAction({ ...actions, add: true , update: false,
          delete: false, });
      }
     else{
      setOpen({
        flag: true,
        message: "Please Enter Rejection Reason",
      });
     }
    };
    const deleteit = (e,record) => {
      setrejectionReason({
        ...rejectionReason,
        Title: record.title,
        ID:record.id
      })
      console.log(record)
      showModal();
      setAction({ ...actions, delete: true, update: false,
        add: false, });
    };
    const update = (e,record) => {
      setrejectionReason({
        ...rejectionReason,
        Title: record.title,
        ID:record.id
      })
      console.log(record)
      setAction({ ...actions, update: true });
    };
  
  
    const [isModalVisible, setIsModalVisible] = useState(false);
  
    const showModal = () => {
      setIsModalVisible(true);
    };
  
    const handleCancel = () => {
      setIsModalVisible(false);
      setAction({ add: false, delete: false,update: false, });
    };
  
    const columns = [
      {
        title: "Rejection Reasons",
        dataIndex: "title",
        key: "title",
        align: "center",
        width: "60%",

      },
      {
        title: "Edit",
        dataIndex: "edit",
        key: "edit",
        align: "center",
        width: "20%",
        render: (text,record) => (
          <div
            // style={{ cursor: "pointer" }}
            onClick={(e)=>update(e,record)}
            className={ `${"icon-edit icon-size-one beachGreen"} ${styles["Onlycursor"]}`}
          />
        ),
      },
  
      {
        title: "Delete",
        dataIndex: "delete",
        key: "delete",
        align: "center",
        width: "20%",
        render: (text,record) => (
          <div
            // style={{ cursor: "pointer" }}
            onClick={(e)=>deleteit(e,record)}
            className={`${"icon-trash icon-size-one pdfRed"} ${styles["Onlycursor"]}`}
          />
        ),
      },
    ];
  
    // props to pass for grouped button bar
    const buttonProps = {
      primaryButton: {
        text: "Yes",
        icon: <i className="icon-check icon-size-one"></i>,
        endIcon: "",
        class: "btnBorderStyledBeach",
        click: () => dispatch(DeleteRejectionReason(rejectionReason,setrejectionReason,setIsModalVisible)),
      },
      secondaryButton: {
        text: "Cancle",
        icon: <i className="icon-close icon-size-one"></i>,
        endIcon: "",
        class: "btnBorderStyledRed",
        click: () => handleCancel(),
      },
    };
  
    const addButtonProps = {
      primaryButton: {
        text: "Proceed",
        icon: null,
        endIcon: <i className="icon-proceed icon-size-one"></i>,
        class: "btnBorderStyledBeach",
        click: () => dispatch(AddRejectionReason(rejectionReason,setIsModalVisible)),
      },
      secondaryButton: {
        text: "Discard",
        icon: <i className="icon-close icon-size-one"></i>,
        endIcon: "",
        class: "btnBorderStyledRed",
        click: () => handleCancel(),
      },
    };
    const handleChange = (e) =>{
      if(e.target.value==""){
        setAction({ ...actions, update: false });
      }
      setrejectionReason({
        ...rejectionReason,
        Title:e.target.value
      })
  }
    useEffect(() => {
      dispatch(GetRejectionReason())
    }, [])
    useEffect(() => {
      if (setupForms.ShowNotification) {
        setOpen({
          flag: true,
          message: setupForms.Message,
        });
        dispatch(HideNotification());
        dispatch(GetRejectionReason())
      }
    }, [setupForms.ShowNotification]);
    console.log(setupForms)
    return (
      <>
        <Title level={3}>Rejection Reasons</Title>
        <Row gutter={[8, 8]}>
          <Col xl={12} lg={12} sm={24}>
            <TextField fullWidth label="Enter Rejection Reasons" 
             value={rejectionReason.Title}
             change={handleChange}
             size="small" required />
          </Col>
          <Col xl={4} lg={4} sm={24}>
        <Button
          text="Search"
          icon={<Search />}
          applyClass="btnDarkSolid"
          size="small"
          click={()=>dispatch(SearchRejectionReason(rejectionReason.Title))}
        />
        </Col>
        <Col xl={4} lg={4} sm={24}>
        <Button
          text="Reset"
          icon={<Restore />}
          applyClass="btnDarkSolid"
          size="small"
          click={()=>{
            setrejectionReason({
              ...rejectionReason,
              Title: ""
            })
            setAction({ ...actions, add: false , update: false,
              delete: false, });
            dispatch(GetRejectionReason())
          }}
        />
        </Col>
          <Col xl={4} lg={4} sm={24}>
          {actions.update? <Button
            text="Update"
            icon={<Edit />}
            applyClass="btnDarkSolid"
            size="small"
            click={()=>dispatch(EditRejectionReason(rejectionReason,setrejectionReason,setAction,actions))}
          />: <Button
          text="Add"
          icon={<AddIcon />}
          applyClass="btnDarkSolid"
          size="small"
          click={add}
        />}
        </Col>
          <Col className={styles["userTop"]} xl={24} lg={22} sm={24}>
          <Table rows={setupForms.RejectionReasons} columns={columns}  scroll={{ x: 'max-content' }} />
          </Col>
        </Row>
        <Modal closeModal={handleCancel} modalState={isModalVisible} width={700}>
          {/* this data will be pass to modal when Add Brower btn will be clicked */}
          {actions.add && (
            <>
              <div
                // display="flex"
                // justifyContent="center"
                // style={{ padding: "40px" }}
                className={styles["Boxdisp"]}
              >
                <Title level={3} align="center">
                  Are you sure you want to add Rejection Reasons
                </Title>
              </div>
              <GroupedButtons data={addButtonProps} />
            </>
          )}
          {/* this data will be pass to modal when delete icon btn in the table  will be clicked */}
          {actions.delete && (
            <>
              <div
                // display="flex"
                // justifyContent="center"
                // style={{ padding: "40px" }}
                className={styles["Boxdisp"]}
              >
                <i className="icon-trash icon-size-two"></i>
                <Title level={3} align="center">
                  Are you sure you want to delete this?
                </Title>
              </div>
              <GroupedButtons data={buttonProps} />
            </>
          )}
        </Modal>
        <Notification setOpen={setOpen} open={open.flag} message={open.message} />
      </>
    );
}

export default RejectionReasons
