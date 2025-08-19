import React from "react";
import useSystemTheme from "../../../../../components/common/hooks/useSystemTheme";

interface InputFieldProps {
  label?: string;
  name: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  value: string;
  isSubmitted?: boolean;
  formik?: {
    touched?: { [key: string]: boolean };
    errors?: { [key: string]: string };
  };
  isLoading?: boolean;
  placeholder?: string;
  fieldType?: React.HTMLInputTypeAttribute;
}

const InputField = React.memo(
  ({
    label = "",
    name,
    onChange = () => {},
    onBlur = () => {},
    value = "",
    isSubmitted = false,
    formik = {},
    isLoading = false,
    placeholder = "",
    fieldType = "text",
  }: InputFieldProps) => {
    const { theme } = useSystemTheme();
    const { touched = {}, errors = {} } = formik;
    const showError = (touched[name] || isSubmitted) && errors[name];
    const inputId = `input-${name}`;

    const inputClasses = `shadow appearance-none border rounded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow-outline ${
      theme === "dark"
        ? "bg-gray-700 text-gray-100 border-gray-600 placeholder-gray-400"
        : "text-gray-700"
    } ${showError ? "border-red-500" : ""}`;

    return (
      <div className="mb-4">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium mb-1 text-gray-700"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          name={name}
          type={fieldType}
          onChange={onChange}
          onBlur={onBlur}
          value={value}
          disabled={isLoading}
          className={inputClasses}
          placeholder={placeholder || undefined}
          aria-invalid={!!showError}
          aria-describedby={showError ? `${inputId}-error` : undefined}
          autoComplete="off"
        />
        {showError && (
          <p
            id={`${inputId}-error`}
            className="text-red-500 text-xs italic mt-1"
          >
            {errors[name]}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;
