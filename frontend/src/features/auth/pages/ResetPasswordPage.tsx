import { useState, type SubmitEvent } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Lock, ArrowLeft, CheckCircle2 } from "lucide-react";

import { resetPassword } from "../../../api/auth.api";
import { useCaptcha } from "../hooks/useCaptcha";
import { CaptchaField } from "../components/CaptchaField";
import { InputBox } from "../components/InputBox";
import { AuthButton } from "../components/AuthButton";

function ResetPasswordPage() {
  const { hash } = useLocation();
  const token = new URLSearchParams(hash.slice(1)).get("token");

  const captcha = useCaptcha();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!token) {
      setError("Invalid or missing reset link.");
      return;
    }

    if (password.length < 8 || password.length > 128) {
      setError("Password must be between 8 and 128 characters.");
      return;
    }

    if (password !== confirm) {
      setError("Passwords don't match.");
      return;
    }

    if (!captcha.captchaId) {
      setError("CAPTCHA not loaded. Please refresh it.");
      return;
    }

    if (!captcha.answer.trim()) {
      setError("Please enter the CAPTCHA.");
      return;
    }

    setSubmitting(true);

    try {
      await resetPassword({
        token,
        password,
        captchaId: captcha.captchaId,
        userAnswer: captcha.answer,
      });

      setDone(true);
      captcha.clearCaptcha();
    } catch (err) {
      console.log(err)
      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message ??
          "Unable to reset your password. Please try again."
          : "Something went wrong. Please try again.",
      );

      // A new CAPTCHA is needed before another submission.
      await captcha.refreshCaptcha();
    } finally {
      setSubmitting(false);
    }
  };

  // Invalid reset link
  if (!token) {
    return (
      <main className="
  flex min-h-screen items-center justify-center
  bg-ivory px-4 py-10
">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center    shadow-sm transition-all duration-300 ease-in-out
          hover:scale-[1.01] hover:shadow-md">
          <h1 className="text-2xl font-bold text-charcoal">
            Invalid Reset Link
          </h1>

          <p className="mt-3 text-sm leading-6 text-secondary">
            This password reset link is missing or invalid.
            Please request a new one.
          </p>

          <Link
            to="/forgot-password"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage"
          >
            <ArrowLeft size={16} />
            Request a new link
          </Link>
        </div>
      </main>
    );
  }

  // Password successfully reset
  if (done) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ivory px-4 py-10">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <CheckCircle2
            size={48}
            className="mx-auto text-forest"
          />

          <h1 className="mt-5 text-2xl font-bold text-charcoal">
            Password Reset Successful
          </h1>

          <p className="mt-3 text-sm leading-6 text-secondary">
            Your password has been updated. You can now log in
            using your new password.
          </p>

          <Link
            to="/login"
            className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sage"
          >
            Back to Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-4 py-10 sm:px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_2px_20px_rgba(37,42,36,0.07)] sm:p-10">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <img
            src="/images/logo/OnYourDoor.svg"
            alt="OnYourDoor"
            className="h-20 w-auto object-contain"
          />

          <p className="mt-2 text-sm font-medium tracking-wide text-secondary">
            Everything on your door
          </p>
        </div>

        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-bold tracking-tight text-charcoal">
            Reset Password
          </h1>

          <p className="mt-2 text-sm leading-6 text-secondary">
            Create a new password for your OnYourDoor account.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <InputBox
            label="New Password"
            type="password"
            placeholder="Enter your new password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            leftIcon={<Lock size={18} />}
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={128}
          />

          <InputBox
            label="Confirm Password"
            type="password"
            placeholder="Confirm your new password"
            value={confirm}
            onChange={(e) => {
              setConfirm(e.target.value);
              setError("");
            }}
            leftIcon={<Lock size={18} />}
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={128}
          />

          {/* CAPTCHA */}
          <CaptchaField
            image={captcha.image || null}
            value={captcha.answer}
            onChange={captcha.setAnswer}
            onRefresh={captcha.refreshCaptcha}
            isLoading={captcha.isLoading}
            error={captcha.error}
            disabled={submitting}
          />

          {error && (
            <p
              role="alert"
              className="text-sm font-medium text-red-600"
            >
              {error}
            </p>
          )}

          <AuthButton
            type="submit"
            isLoading={submitting}
            disabled={captcha.isLoading || !captcha.captchaId}
          >
            Reset Password
          </AuthButton>
        </form>

        {/* Back to login */}
        <Link
          to="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-sage"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    </main>
  );
}

export default ResetPasswordPage;
