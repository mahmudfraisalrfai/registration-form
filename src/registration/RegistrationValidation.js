const validateName = (name) => {
  if (!name.trim()) {
    return "Full name is required";
  }

  return "";
};
const validateEmail = (email) => {
  if (!email.trim()) {
    return "Email is required";
  }

  const emailRegex = /\S+@\S+\.\S+/;

  if (!emailRegex.test(email)) {
    return "Please enter a valid email";
  }

  return "";
};
const validatePassword = (password) => {
  if (!password.trim()) {
    return "Password is required";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }

  return "";
};
const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword.trim()) {
    return "Please confirm your password";
  }

  if (password !== confirmPassword) {
    return "Passwords do not match";
  }

  return "";
};

export {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
};
