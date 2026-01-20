import { betterAuth } from "better-auth";
import { emailOTP } from "better-auth/plugins";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "password",
    database: "postgres",
  }),
  plugins: [
    emailOTP({
      async sendVerificationOTP({ type, email, otp }) {
        console.log(`Generated OTP ${otp} for email ${email} and type ${type}`);
        if (type === "sign-in") {
          console.log(`Sending sign-in OTP ${otp} to email ${email}`);
        } else if (type === "email-verification") {
          // Send the OTP for email verification
        } else {
          // Send the OTP for password reset
        }
      },
    }),
  ],
});
