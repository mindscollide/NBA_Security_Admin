import React, { useState } from "react";
import { Input } from "antd";
import styles from "../../field.module.css";

// Replaces MUI's outlined TextField (same approach as NBA_MAIN). Every size
// this app passes renders at antd's "large" (40px), the height MUI's
// size="small" outlined field had. The props are this app's own: `disabled`,
// `defaultValue` and `isUpperCase` behave as they did on MUI.
const CustomizedTextField = ({
  ref,
  id,
  focus,
  value,
  defaultValue,
  label,
  size,
  width,
  required,
  disabled,
  type,
  helper,
  error,
  fullWidth,
  multiline,
  rows,
  placeholder,
  autoComplete,
  textLength,
  margin,
  change,
  name,
  minLength,
  isUpperCase,
  // MUI's InputLabelProps={{ shrink: true }}: the label always sits on the border
  shrink,
}) => {
  const InputComponent = multiline ? Input.TextArea : Input;
  // Like MUI's outlined label: inside the empty field at rest, on the border
  // once the field is focused or has a value (the placeholder shows only then).
  const [focused, setFocused] = useState(false);
  // MUI rendered the value as text, so [] (used by some search fields) is empty too.
  const empty = value === null || value === undefined || String(value) === "";
  const resting = label && empty && !focused && !shrink;
  return (
    <div
      className={styles.wrapper}
      // Without fullWidth, MUI's field sized to its input (about 20
      // characters); an inline-block wrapper keeps that. (This app never
      // applied `width`/`margin` to the MUI field, so they stay unused.)
      style={{
        width: fullWidth ? "100%" : "auto",
        display: fullWidth ? "block" : "inline-block",
      }}
    >
      {label ? (
        <span
          className={resting ? styles.restingLabel : styles.floatingLabel}
          style={resting && multiline ? { top: 20 } : undefined}
        >
          {label}
          {required ? <span className={styles.required}> *</span> : null}
        </span>
      ) : null}
      <InputComponent
        ref={ref && ref}
        id={id && id}
        onFocus={(e) => {
          setFocused(true);
          if (focus) focus(e);
        }}
        onBlur={() => setFocused(false)}
        name={name && name}
        onChange={change}
        className={`${styles.field} ${error ? styles.error : ""}`}
        style={{
          textTransform: isUpperCase ? "uppercase" : "none",
          // MUI outlined insets: size="small" fields are 40px high; without a
          // size MUI used its 56px "medium" field.
          padding:
            size === "small"
              ? multiline ? "10.5px 14px" : "7px 14px"
              : multiline ? "18.5px 14px" : "15px 14px",
        }}
        placeholder={resting ? undefined : placeholder && placeholder}
        rows={multiline ? rows : undefined}
        value={value === null ? "" : value}
        defaultValue={defaultValue}
        size="large"
        type={type}
        maxLength={textLength}
        minLength={minLength}
        disabled={disabled ? true : false}
        required={required ? true : false}
        autoComplete={autoComplete}
      />
      {error && helper ? <div className={styles.helper}>{helper}</div> : null}
    </div>
  );
};
export default CustomizedTextField;
