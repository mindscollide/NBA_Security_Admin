import React from "react";
import { DatePicker, Space, Typography } from "antd";
import styles from "./startDate.module.css";
import dayjs from "dayjs";
const StartToEndDate = ({ label, width, size, change, DateRange ,startvalue,endvalue}) => {
  const { Text } = Typography;
  const { RangePicker } = DatePicker;
  let dateFormat = "DD-MM-YYYY"
  const picker = (e, dateStr) => {
    const date = {
      name: "dater",
      startDate: dateStr[1] ? dateStr[1] : null,
      endDate: dateStr[0] ? dateStr[0] : null,
    };
    change(date, null);
  };
  const disabledDate = (value) => {
    // Can not select future dates
    return value && value > dayjs().endOf("day");
  };
  return (
    <div className={styles["boxStart"]}>
      {label ? <Text className={styles["textWidth"]}>{label}</Text> : null}
      <RangePicker
        disabledDate={DateRange ? disabledDate : false}
        onChange={picker}
        value={startvalue && endvalue?[dayjs(startvalue, dateFormat), dayjs(endvalue, dateFormat)]:null}
        format={dateFormat}
        size={size}
        // style={{ width: `${width}`, marginLeft: "5px" }}
      />
    </div>
  );
};

export default StartToEndDate;
