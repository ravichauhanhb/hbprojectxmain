/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authApi } from "../../../../services/api/authService";
import useSystemTheme from "../../../../components/common/hooks/useSystemTheme";
import PaaswordFiled from "../uis/PaaswordFiled";
import SubmitButton from "../uis/SubmitButton";
import Loader from "../../../../components/common/loader";
import { handleError } from "../../../../utils/errorHandlers";
import { debounce } from "lodash";

// Yup validation schema
const validationSchema = Yup.object().shape({
  newPassword: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
    )
    .required("New password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required("Please confirm your password"),
});

type FormValues = {
  newPassword: string;
  confirmPassword: string;
};

const ChangePassword = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { themeBgColor, themeTextColor } = useSystemTheme();
  const [isTokenValid, setIsTokenValid] = useState<boolean | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const initialValues: FormValues = {
    newPassword: "",
    confirmPassword: "",
  };
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleSubmit,
  });

  // Create debounced verify function
  const debouncedVerifyToken = useMemo(
    () =>
      debounce(async (tokenToVerify: string) => {
        verifyToken(tokenToVerify);
      }, 500), // 500ms debounce delay
    []
  );

  /**
   * Verify reset token
   */
  async function verifyToken(tokenTxt: string = "") {
    try {
      setIsLoading(true);
      const response = await authApi.validateResetPasswordToken({
        token: tokenTxt,
      });
      setIsTokenValid(response.valid);

      if (!response.valid) {
        toast.error(response.message || "Invalid or expired token");
        setTimeout(() => navigate("/forgot-password"), 3000);
      }
    } catch (error) {
      handleError(error);
      setIsTokenValid(false);
      setTimeout(() => navigate("/forgot-password"), 3000);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(values: FormValues) {
    try {
      if (!token) {
        toast.error("Invalid or missing reset token");
        return;
      }
      setIsLoading(true);
      await authApi.changePassword({
        token,
        new_password: values.newPassword,
      });

      toast.success("Password changed successfully! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (typeof token === "string" && token.trim() !== "") {
      debouncedVerifyToken(token);
    }
  }, [token]);

  return (
    <div
      className={`border border-gray-200 rounded-lg px-8 pt-8 pb-8 w-full max-w-md ${themeBgColor}`}
    >
      <div className={`${isTokenValid === false ? "hidden" : ""}`}>
        <h2
          className={`mt-6 text-center text-3xl font-extrabold ${themeTextColor}`}
        >
          Change Your Password
        </h2>
        <p className={`mt-2 text-sm mb-6 text-center ${themeTextColor}`}>
          Please enter your new password below.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          if (!isSubmitted) {
            setIsSubmitted(true);
          }
          formik.handleSubmit(event);
        }}
        className={`mt-8 space-y-6 ${isLoading || isTokenValid === false ? "hidden" : ""}`}
      >
        <div className="rounded-md space-y-4">
          <PaaswordFiled
            label="New Password"
            name="newPassword"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.newPassword}
            isSubmitted={isSubmitted}
            formik={formik}
            isLoading={isLoading}
            placeholder="Enter your new password"
          />
        </div>
        <div className="rounded-md space-y-4">
          <PaaswordFiled
            label="Confirm New Password"
            name="confirmPassword"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.confirmPassword}
            isSubmitted={isSubmitted}
            formik={formik}
            isLoading={isLoading}
            placeholder="Confirm your new password"
          />
        </div>
        <div>
          <SubmitButton label="Change Password" />
        </div>
      </form>
      <div
        className={`text-center ${isLoading || isTokenValid === false ? "hidden" : ""}`}
      >
        <Link
          to="/login"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          Back to login
        </Link>
      </div>
      <div
        className={`text-center ${!isLoading || isTokenValid === false ? "hidden" : ""}`}
      >
        <Loader type="component" />
      </div>
      <div
        className={`${isTokenValid === true || isTokenValid === null ? "hidden" : ""}`}
      >
        <h2 className="text-2xl font-bold text-center mb-4 text-red-600">
          Invalid or Expired Link
        </h2>
        <p className={`text-center mb-6 ${themeTextColor}`}>
          The password reset link is invalid or has expired. Please request a
          new one.
        </p>
        <div className="text-center">
          <Link
            to="/forgotPassword"
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            Request New Reset Link
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
