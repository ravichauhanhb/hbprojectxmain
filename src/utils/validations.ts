import * as Yup from "yup";

export const getPasswordValidation = (fieldName: string = 'Password') => {
  return Yup.string()
    .min(8, `${fieldName} must be at least 8 characters`)
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
      `${fieldName} must contain at least one uppercase letter, one lowercase letter, one number, and one special character`
    );
};

// For backward compatibility
export const passwordValidation = getPasswordValidation();
