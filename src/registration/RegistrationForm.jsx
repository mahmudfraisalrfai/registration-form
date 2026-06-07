import { useState } from "react";
import RegistrationField from "./RegistrationField";
import Button from "../shared/Button";
import "./Registration.css";
import { initialFormState, initialErrorState } from "./RegistrationState";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from "./RegistrationValidation";

function RegistrationForm() {
  const [formData, setFormData] = useState(initialFormState);

  const [errors, setErrors] = useState(initialErrorState);

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }
  };
  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        return validateName(value);

      case "email":
        return validateEmail(value);

      case "password":
        return validatePassword(value);

      case "confirmPassword":
        return validateConfirmPassword(formData.password, value);

      default:
        return "";
    }
  };
  const validateForm = () => {
    const newErrors = {
      fullName: validateName(formData.fullName),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(
        formData.password,
        formData.confirmPassword,
      ),
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitted(true);
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    const error = validateField(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  if (isSubmitted) {
    return (
      <div className="success">
        <h2>Account Created</h2>
        <p>Your registration is completed.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Create Account</h1>

      <p>Enter your information to create a new account.</p>

      <RegistrationField
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        onBlur={handleBlur}
      />

      <RegistrationField
        label="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        onBlur={handleBlur}
      />

      <RegistrationField
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        onBlur={handleBlur}
      />

      <RegistrationField
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        onBlur={handleBlur}
      />

      <Button type="submit">Create Account</Button>
    </form>
  );
}

export default RegistrationForm;
