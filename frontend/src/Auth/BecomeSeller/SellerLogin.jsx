import { Button, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { useAppDispatch, useAppSelector } from "../../Redux Toolkit/store";
import {
  sendLoginOtp,
  verifyLoginOtp,
} from "../../Redux Toolkit/features/seller/sellerAuthentication";
import { useNavigate } from "react-router";

const SellerLogin = () => {
  const { sellerAuth } = useAppSelector((store) => store);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const formik = useFormik({
    initialValues: { email: "", otp: "" },
    onSubmit: (values) => {
      dispatch(verifyLoginOtp({ ...values, navigate }));
    },
  });

  const handleSentOtp = () => {
    dispatch(sendLoginOtp({ email: formik.values.email }));
  };

  return (
    <div>
      <h1 className="text-2xl text-center font-bold pb-5">Seller Login</h1>
      <div className="space-y-5">
        <TextField
          fullWidth
          name="email"
          label="E-mail"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        {sellerAuth.otpSent && (
          <TextField
            fullWidth
            name="otp"
            label="OTP"
            value={formik.values.otp}
            onChange={formik.handleChange}
          />
        )}

        <Button
          onClick={sellerAuth.otpSent ? formik.handleSubmit : handleSentOtp}
          fullWidth
          sx={{ py: "12px" }}
          variant="contained"
        >
          {sellerAuth.otpSent ? "Login" : "Send OTP"}
        </Button>
      </div>
    </div>
  );
};

export default SellerLogin;
