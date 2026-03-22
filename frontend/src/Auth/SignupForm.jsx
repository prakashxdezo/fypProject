import { Button, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { useAppDispatch, useAppSelector } from "../Redux Toolkit/store";
import {
  sendLoginSignupOtp,
  signup,
} from "../Redux Toolkit/features/Auth/AuthSlice";
import { useNavigate } from "react-router";

const SignupForm = () => {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      otp: "",
      fullName: "",
    },
    onSubmit: (values) => {
      if (!auth.otpSent) {
        // Send OTP first
        dispatch(sendLoginSignupOtp({ email: values.email }));
      } else {
        // Signup after OTP entered
        dispatch(signup({ ...values, navigate }));
      }
    },
  });

  return (
    <div>
      <h1 className="text-2xl text-center font-bold pb-5">Signup</h1>

      <form onSubmit={formik.handleSubmit} className="space-y-5">
        {/* Email input */}
        <div>
          <TextField
            fullWidth
            name="email"
            label="E-mail"
            value={formik.values.email}
            onChange={formik.handleChange}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </div>

        {/* Show these fields only after OTP is sent */}
        {auth.otpSent && (
          <>
            <div>
              <TextField
                fullWidth
                name="fullName"
                label="Full Name"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                error={
                  formik.touched.fullName && Boolean(formik.errors.fullName)
                }
                helperText={formik.touched.fullName && formik.errors.fullName}
              />
            </div>

            <div>
              <TextField
                fullWidth
                name="otp"
                label="OTP"
                value={formik.values.otp}
                onChange={formik.handleChange}
                error={formik.touched.otp && Boolean(formik.errors.otp)}
                helperText={formik.touched.otp && formik.errors.otp}
              />
            </div>
          </>
        )}

        {/* Submit button */}
        <div>
          <Button
            fullWidth
            sx={{ py: "12px" }}
            type="submit"
            variant="contained"
          >
            {auth.otpSent ? "Create Account" : "Send OTP"}
          </Button>
        </div>

        {/* Optional: show loading and error */}
        {auth.loading && <p>Loading...</p>}
        {auth.error && <p className="text-red-500">{auth.error}</p>}
      </form>
    </div>
  );
};

export default SignupForm;
