/* eslint-disable react-hooks/exhaustive-deps */
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authApi } from "../../../../services/api/authService";
import { handleError } from "../../../../utils/errorHandlers";
import { Link, useNavigate } from "react-router-dom";
import useSystemTheme from "../../../../components/common/hooks/useSystemTheme";
import InputField from "../uis/InputField";
import SubmitButton from "../uis/SubmitButton";
import Loader from "../../../../components/common/loader";
import { toast } from "react-hot-toast";
import PaaswordFiled from "../uis/PaaswordFiled";
import { getPasswordValidation } from "../../../../utils/validations";

function RegisterComp() {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { themeBgColor, themeTextColor } = useSystemTheme();
  const navigate = useNavigate();

  /**
   * Submit form
   */
  const submitForm = async (values: any) => {
    try {
      setIsLoading(true);
      const response = await authApi.register({
        email: values.email,
        first_name: values.firstName,
        last_name: values.lastName,
        password: values.password,
      });

      if (response?.message) {
        toast.success("Registration successful! Please login to continue.");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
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
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      firstName: Yup.string()
        .min(2, "First name must be at least 2 characters")
        .required("First name is required"),
      lastName: Yup.string()
        .min(2, "Last name must be at least 2 characters")
        .required("Last name is required"),
      password: getPasswordValidation().required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),
    }),
    onSubmit: (values) => {
      // Remove confirmPassword before submitting
      const { confirmPassword, ...submitValues } = values;
      submitForm(submitValues);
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
            Create an account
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
              name="email"
              fieldType="email"
              label="Email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isSubmitted={isSubmitted}
              formik={formik}
              isLoading={isLoading}
              placeholder="Enter your email"
            />
          </div>
          <div className="rounded-md space-y-4">
            <InputField
              name="firstName"
              fieldType="text"
              label="First name"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isSubmitted={isSubmitted}
              formik={formik}
              isLoading={isLoading}
              placeholder="Enter your first name"
            />
          </div>
          <div className="rounded-md space-y-4">
            <InputField
              name="lastName"
              fieldType="text"
              label="Last name"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isSubmitted={isSubmitted}
              formik={formik}
              isLoading={isLoading}
              placeholder="Enter your last name"
            />
          </div>
          <div className="rounded-md space-y-4">
            <PaaswordFiled
              name="password"
              label="Password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isSubmitted={isSubmitted}
              formik={formik}
              isLoading={isLoading}
              placeholder="Enter your password"
            />
          </div>
          <div className="rounded-md space-y-4">
            <PaaswordFiled
              name="confirmPassword"
              label="Confirm Password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isSubmitted={isSubmitted}
              formik={formik}
              isLoading={isLoading}
              placeholder="Enter your confirm password"
            />
          </div>
          <div>
            <SubmitButton label="Register" />
          </div>
        </form>
        <div className={`text-center ${isLoading ? "hidden" : ""}`}>
          <Link
            to="/login"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Already have an account? Sign in
          </Link>
        </div>
        <div className={`text-center ${!isLoading ? "hidden" : ""}`}>
          <Loader type="component" />
        </div>
      </div>
    </>
  );
}

export default RegisterComp;
