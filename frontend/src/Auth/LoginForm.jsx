import { Button, TextField, Box } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import React from "react";
import { useAppDispatch, useAppSelector } from "../Redux Toolkit/store";
import {
  sendLoginSignupOtp,
  signin,
} from "../Redux Toolkit/features/Auth/AuthSlice";
import { useNavigate } from "react-router";

const LoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: { email: "", otp: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
      otp: Yup.string().required(auth.otpSent ? "OTP is required" : ""),
    }),
    onSubmit: (values) => {
      dispatch(signin({ ...values, navigate }));
    },
  });

  const handleSendOtp = () => {
    if (!formik.values.email) {
      formik.setFieldError("email", "Email is required");
      return;
    }
    dispatch(sendLoginSignupOtp({ email: formik.values.email }));
  };

  return (
    <Box
      maxWidth={400}
      mx="auto"
      mt={5}
      p={3}
      boxShadow={3}
      borderRadius={2}
      bgcolor="white"
    >
      <h1 className="text-2xl font-bold text-center mb-4">Login</h1>
      <form>
        <Box mb={2}>
          <TextField
            fullWidth
            name="email"
            label="E-mail"
            value={formik.values.email}
            onChange={formik.handleChange}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </Box>

        {auth.otpSent && (
          <Box mb={2}>
            <TextField
              fullWidth
              name="otp"
              label="OTP"
              value={formik.values.otp}
              onChange={formik.handleChange}
              error={formik.touched.otp && Boolean(formik.errors.otp)}
              helperText={formik.touched.otp && formik.errors.otp}
            />
          </Box>
        )}

        <Box mt={3}>
          <Button
            fullWidth
            variant="contained"
            type="button"
            onClick={auth.otpSent ? formik.handleSubmit : handleSendOtp}
          >
            {auth.otpSent ? "Login" : "Send OTP"}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default LoginForm;
