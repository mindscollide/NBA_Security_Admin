import { Checkbox } from "antd";
import styles from "../UserManagement/checkboxlist.module.css";
function onChange(checkedValues) {
  console.log("checked = ", checkedValues);
}

// const Styles={
//  parentCheckBox:{
//   color: "#035F5C",
//   fontWeight: "600",
//  },
//  childCheckbox:{
//    marginTop:10
//  }
// }

const CheckBoxesList = () => {
  return (
    <>
      <Checkbox.Group className={styles["checkBoxWidth"]} onChange={onChange}>
        <div className={styles["boxCheck"]}>
          <Checkbox value="CaptureWriteOff">
            <span
              // style={Styles.parentCheckBox}
              className={styles["parentCheckBox"]}
            >
              {" "}
              Capture Write Off
            </span>
          </Checkbox>
          <Checkbox
            value="AddWriteOff"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            Add Write Off
          </Checkbox>
          <Checkbox
            value="EditWriteOff"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            Edit Write Off
          </Checkbox>
        </div>
      </Checkbox.Group>

      <div className={styles["marTop"]} />
      <Checkbox.Group className={styles["widthCheckBox"]} onChange={onChange}>
        <div className={styles["boxCheck"]}>
          <Checkbox value="Reports">
            <span
              // style={Styles.parentCheckBox}
              className={styles["parentCheckBox"]}
            >
              Reports
            </span>
          </Checkbox>
          <Checkbox
            value="CompleteReport"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            Complete Report
          </Checkbox>
          <Checkbox
            value="Credit Policy"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            Credit Policy
          </Checkbox>
          <Checkbox
            value="Balance Sheet Format"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            Balance Sheet Format
          </Checkbox>
        </div>
      </Checkbox.Group>
      <div className={styles["marTop"]} />
      <Checkbox.Group className={styles["widthCheckBox"]} onChange={onChange}>
        <div className={styles["boxCheck"]}>
          <Checkbox value="Audit rail">
            <span
              // style={Styles.parentCheckBox}
              className={styles["parentCheckBox"]}
            >
              {" "}
              Audit Trail
            </span>
          </Checkbox>
          <Checkbox
            value="UserActivity"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            User Activity
          </Checkbox>
          <Checkbox
            value="UserLoginHistory"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            User Login History
          </Checkbox>
          <Checkbox
            value="CurrentlyLoggedinUsers"
            // style={Styles.childCheckbox}
            className={styles["childCheckBox"]}
          >
            Currently Logged in Users
          </Checkbox>
        </div>
      </Checkbox.Group>
    </>
  );
};

export default CheckBoxesList;
