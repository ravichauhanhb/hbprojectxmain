/* eslint-disable react-hooks/exhaustive-deps */
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authApi } from "../../../../services/api/authService";
import { LoginRequest } from "../../types/users";
import { handleError } from "../../../../utils/errorHandlers";
import { Link } from "react-router-dom";
import useSystemTheme from "../../../../components/common/hooks/useSystemTheme";
import InputField from "../uis/InputField";
import SubmitButton from "../uis/SubmitButton";
import Loader from "../../../../components/common/loader";
import { toast } from "react-hot-toast";
import PaaswordFiled from "../uis/PaaswordFiled";
import { useUserStore } from "../../../../store/userStore";
import { useNavigate } from "react-router-dom";

function LoginComp() {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { themeBgColor, themeTextColor } = useSystemTheme();
  const navigate = useNavigate();

  /**
   * Submit form
   */
  const submitForm = async (values: LoginRequest) => {
    try {
      setIsLoading(true);
      const response = await authApi.login(values);
      console.log(response);
      if (
        typeof response?.message === "string" &&
        response.message.trim() !== ""
      ) {
        useUserStore.setState({
          user: response?.user,
          isAuthenticated: true,
          token: response?.access_token,
          refreshToken: response?.refresh_token,
        });
        toast.success("Login successful");
        setTimeout(() => {
          navigate("/dashboard");
        }, 3000);
      }
    } catch (error) {
      console.error(error);
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
          "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
        )
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      submitForm(values);
    },
  });

  return (
    <>
      <div
        className={`border border-gray-200 rounded-lg px-8 pt-8 pb-8 w-full max-w-md ${themeBgColor}`}
      >
        <div>
          <h2
            className={`mt-6 text-center text-3xl font-extrabold ${themeTextColor}`}
          >
            Login
          </h2>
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
              label="Email"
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
          <div className="rounded-md space-y-4">
            <PaaswordFiled
              label="Password"
              name="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              isSubmitted={isSubmitted}
              formik={formik}
              isLoading={isLoading}
              placeholder="Enter your password"
            />
          </div>
          <div>
            <SubmitButton label="Login" />
          </div>
        </form>
        <div className={`text-center mt-4 ${isLoading ? "hidden" : ""}`}>
          Don't have an account?{" "}
          <Link to="/register" className="font-bold text-blue-500">
            Register
          </Link>
        </div>
        <div className={`text-center mt-4 ${isLoading ? "hidden" : ""}`}>
          Forgot Password?{" "}
          <Link to="/forgotPassword" className="font-bold text-blue-500">
            Forgot Password
          </Link>
        </div>
        <div className={`text-center ${!isLoading ? "hidden" : ""}`}>
          <Loader type="component" />
        </div>
      </div>
    </>
  );
}

export default LoginComp;
