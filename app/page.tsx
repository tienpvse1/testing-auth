"use client";
import { useState } from "react";
import { authClient } from "./lib/auth-client";

const testingEmail = "user@example.com";
export default function Home() {
  const [otp, setOtp] = useState("");
  async function sendOTP() {
    const { data, error } = await authClient.emailOtp.sendVerificationOtp({
      email: testingEmail, // required
      type: "sign-in", // required
    });
    console.log({
      data,
      error,
    });
  }

  async function verifyOTP() {
    const { data, error } = await authClient.signIn.emailOtp({
      email: testingEmail, // required
      otp: otp, // required
    });
    console.log({
      data,
      error,
    });
  }

  return (
    <div>
      <button onClick={sendOTP}>Send OTP</button>
      <input value={otp} onChange={(e) => setOtp(e.target.value)} />
      <button onClick={verifyOTP}>Verify OTP</button>
    </div>
  );
}
