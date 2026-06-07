import { useState } from "react";
import eyeIcon from "../assets/eyeIcon.svg?url";
import eyeOffIcon from "../assets/eyeOffIcon.svg?url";

const RegistrationField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
}) => {
  const [show, setShow] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && show ? "text" : type;

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>

      <div className="input-wrapper">
        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={error ? "error-input" : ""}
        />

        {isPassword && (
          <button
            type="button"
            className="toggle-password"
            aria-pressed={show}
            onClick={() => setShow((s) => !s)}
            title={show ? "Hide password" : "Show password"}
            aria-label={show ? "Hide password" : "Show password"}
          >
            <img
              src={show ? eyeOffIcon : eyeIcon}
              alt={show ? "Hide password" : "Show password"}
              width={18}
              height={18}
            />
          </button>
        )}
      </div>

      {error && <span className="error">{error}</span>}
    </div>
  );
};

export default RegistrationField;
