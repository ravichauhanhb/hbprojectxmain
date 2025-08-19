import { useState } from "react";
import useSystemTheme from "../../../../../components/common/hooks/useSystemTheme";

const PaaswordFiled = ({
  label = "",
  name = "",
  onChange = () => {},
  onBlur = () => {},
  value = "",
  isSubmitted = false,
  formik = {},
  isLoading = false,
  placeholder = "",
}: {
  label?: string;
  name: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  value: string;
  isSubmitted: boolean;
  formik: any;
  isLoading: boolean;
  placeholder?: string;
}) => {
  const { theme } = useSystemTheme();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label
        className={`block text-sm font-semibold mb-2 ${
          theme === "dark" ? "text-gray-200" : "text-gray-700"
        }`}
        htmlFor={name}
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`shadow appearance-none border rounded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow-outline pr-10 ${
            theme === "dark"
              ? "bg-gray-700 text-gray-100 border-gray-600 placeholder-gray-400"
              : "text-gray-700"
          }`}
          placeholder={placeholder}
          autoComplete="off"
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 focus:outline-none"
          tabIndex={-1}
          aria-label={showPassword ? "Hide password" : "Show password"}
          disabled={isLoading}
        >
          {showPassword ? (
            <img
              src="../images/eyeOff.svg"
              alt="Hide password"
              title="Hide password"
              className="w-5 h-5"
            />
          ) : (
            <img
              src="../images/eyeOn.svg"
              alt="Show password"
              title="Show password"
              className="w-5 h-5"
            />
          )}
        </button>
      </div>
      {isSubmitted && formik.touched?.[name] && formik.errors?.[name] && (
        <div className="text-red-500 text-xs mt-1">{formik.errors?.[name]}</div>
      )}
    </div>
  );
};

export default PaaswordFiled;
