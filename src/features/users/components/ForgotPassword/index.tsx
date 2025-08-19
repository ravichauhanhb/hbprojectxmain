import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { authApi } from "../../../../services/api/authService";
import { handleError } from "../../../../utils/errorHandlers";
import { toast } from "react-hot-toast";
import useSystemTheme from "../../../../components/common/hooks/useSystemTheme";
import Loader from "../../../../components/common/loader";
import InputField from "../uis/InputField";
import SubmitButton from "../uis/SubmitButton";

const ForgotPassword = () => {
  const { themeBgColor, themeTextColor } = useSystemTheme();
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  /**
   * Handle forgot password
   */
  async function handleForgotPassword(values: { email: string }) {
    try {
      setIsLoading(true);
      await authApi.forgotPassword({ email: values.email });
      toast.success("Password reset link has been sent to your email");
    } catch (error) {
      console.error(error);
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    }),
    onSubmit: async (values) => {
      await handleForgotPassword(values);
    },
  });

  return (
    <div
      className={`border border-gray-200 rounded-lg px-8 pt-8 pb-8 w-full max-w-md ${themeBgColor}`}
    >
      <div>
        <h2
          className={`mt-6 text-center text-3xl font-extrabold ${themeTextColor}`}
        >
          Reset Password
        </h2>
        <p className={`mt-2 text-sm mb-6 text-center ${themeTextColor}`}>
          Enter your email address and we'll send you a link to reset your
          password.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          if (!isSubmitted) {
            setIsSubmitted(true);
          }
          formik.handleSubmit(event);
        }}
        className={`mt-8 space-y-6 ${isLoading ? "hidden" : ""}`}
      >
        <div className="rounded-md space-y-4">
          <InputField
            label="Email address"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            isSubmitted={isSubmitted}
            formik={formik}
            isLoading={isLoading}
            placeholder="Enter your email"
          />
        </div>
        <div>
          <SubmitButton label="Send Reset Link" />
        </div>
      </form>
      <div className={`text-center ${isLoading ? "hidden" : ""}`}>
        <Link
          to="/login"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          Back to login
        </Link>
      </div>
      <div className={`text-center ${!isLoading ? "hidden" : ""}`}>
        <Loader type="component" />
      </div>
    </div>
  );
};

export default ForgotPassword;
