
import { useState, type SubmitEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";

import { AuthIllustration } from "../components/RegisterIllustration";
import { InputBox } from "../components/InputBox";
import { AuthButton } from "../components/AuthButton";

import { forgotPassword } from "../../../api/auth.api";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSuccess(false);
    setError("");
    setSubmitting(true);

    try {
      await forgotPassword({ email });
      setSuccess(true);
    } catch {
      setError("Unable to send the reset link. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5EF] px-4 py-5 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto grid min-h-[620px] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_2px_20px_rgba(37,42,36,0.07)] lg:grid-cols-2">
        {/* Illustration Panel */}
        <section className="relative hidden overflow-hidden lg:block [&>*]:!absolute [&>*]:!inset-0 [&>*]:!m-0 [&>*]:!max-h-none [&>*]:!max-w-none [&>*]:!p-0 [&_img]:!h-full [&_img]:!w-full [&_img]:!max-h-none [&_img]:!max-w-none [&_img]:!object-cover">
          <AuthIllustration />
        </section>

        {/* Form Panel */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="mb-9 flex flex-col items-center text-center">
              <img
                src="/images/logo/OnYourDoor.svg"
                alt="OnYourDoor"
                className="mb-2 h-20 w-auto object-contain"
              />

              <p className="text-sm font-medium tracking-wide text-secondary">
                Everything on your door
              </p>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Forgot Password?
              </h1>

              <p className="mt-3 text-sm leading-6 text-secondary">
                Don't worry! It happens. Enter your registered email address
                and we'll help you reset your password.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <InputBox
                label="Email Address"
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSuccess(false);
                  setError("");
                }}
                leftIcon={<Mail size={18} />}
                autoComplete="email"
                required
              />

              {/* Feedback Message */}
              {success && (
                <p
                  role="status"
                  className="text-sm font-medium text-forest"
                >
                  A password reset link has been sent to your email.
                </p>
              )}

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-red-600"
                >
                  {error}
                </p>
              )}

              <div className="pt-3">
                <AuthButton
                  type="submit"
                  bgColor="#2F5D3A"
                  textColor="#FFFFFF"
                  isLoading={submitting}
                >
                  Reset Password
                </AuthButton>
              </div>
            </form>

            {/* Back to Login */}
            <Link
              to="/login"
              className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-sage"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default ForgotPasswordPage;
