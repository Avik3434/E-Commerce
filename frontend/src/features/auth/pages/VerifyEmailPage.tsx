import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

import {
  verifyEmail,
  resendVerificationEmail,
} from "../../../api/auth.api";

function VerifyEmailPage() {
  const { hash } = useLocation();

  const token = new URLSearchParams(hash.slice(1)).get("token");

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [verified, setVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async () => {
    if (!token || submitting || verified) return;

    setSubmitting(true);
    setMessage("");

    try {
      await verifyEmail(token);
      setVerified(true);
    } catch (error: unknown) {
      setMessage(
        axios.isAxiosError(error)
          ? error.response?.data?.message ??
              "Could not reach the server."
          : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!email.trim() || resending) return;

    setResending(true);
    setMessage("");

    try {
      const result = await resendVerificationEmail({ email: email.trim()});
      setMessage(
        result.message ??
          "If your account is eligible, a verification email has been sent."
      );
    } catch (error: unknown) {
      setMessage(
        axios.isAxiosError(error)
          ? error.response?.data?.message ??
              "Could not reach the server."
          : "Something went wrong."
      );
    } finally {
      setResending(false);
    }
  };

  if (verified) {
    return (
      <main className="min-h-screen grid place-items-center p-6">
        <section className="w-full max-w-md border rounded-lg p-8">
          <h1 className="text-2xl font-semibold mb-4">
            Email verified
          </h1>

          <p className="mb-6">
            Your email has been successfully verified.
          </p>

          <Link to="/login" className="underline">
            Continue to login
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <section className="w-full max-w-md border rounded-lg p-8">
        <h1 className="text-2xl font-semibold mb-4">
          Verify your email
        </h1>

        {token && (
          <div className="mb-6">
            <p className="mb-4">
              Click below to verify your email address.
            </p>

            <button
              type="button"
              onClick={handleVerify}
              disabled={submitting}
              className="w-full border rounded-md p-3 disabled:opacity-50"
            >
              {submitting ? "Verifying..." : "Verify email"}
            </button>
          </div>
        )}

        <div className="grid gap-3">
          <p>
            Didn't receive your verification email? Request a new one.
          </p>

          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
            className="w-full border rounded-md p-3"
          />

          <button
            type="button"
            onClick={handleResend}
            disabled={resending || !email.trim()}
            className="w-full border rounded-md p-3 disabled:opacity-50"
          >
            {resending ? "Sending..." : "Resend verification email"}
          </button>
        </div>

        {message && (
          <p role="status" aria-live="polite" className="mt-4">
            {message}
          </p>
        )}

        <p className="mt-6 text-sm">
          Already verified?{" "}
          <Link to="/login" className="underline">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}

export default VerifyEmailPage;