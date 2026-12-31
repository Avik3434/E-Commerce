
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  MailCheck,
  ShieldCheck,
} from "lucide-react";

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
      const result = await resendVerificationEmail({
        email: email.trim(),
      });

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


  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-border bg-white p-7 shadow-[0_8px_30px_rgba(37,42,36,0.06)] sm:p-10">



        {verified ? (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF2E8]">
              <CheckCircle2
                size={34}
                className="text-forest"
                strokeWidth={1.7}
              />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-charcoal">
              Email verified!
            </h1>

            <p className="mt-3 text-sm leading-6 text-secondary">
              Your email address has been successfully verified.
              Your OnYourDoor account is ready to use.
            </p>

            <Link
              to="/login"
              className="mt-8 flex w-full items-center justify-center rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
            >
              Continue to login
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2E8]">
                {token ? (
                  <MailCheck size={27} className="text-forest" />
                ) : (
                  <Mail size={27} className="text-forest" />
                )}
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-charcoal">
                {token ? "Verify your email" : "Email verification"}
              </h1>

              <p className="mt-3 text-sm leading-6 text-secondary">
                {token
                  ? "You're almost there! Verify your email address to activate your OnYourDoor account."
                  : "Your verification link is missing or invalid. You can request a new verification email below."}
              </p>
            </div>

            {token && (
              <div className="mb-8 rounded-xl border border-border bg-ivory/60 p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-forest"
                  />

                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      Confirm your email address
                    </p>
                    <p className="mt-1 text-xs leading-5 text-secondary">
                      Click below to complete your email verification.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={submitting}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Verifying...
                    </>
                  ) : (
                    "Verify email address"
                  )}
                </button>
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-base font-semibold text-charcoal">
                Didn't receive an email?
              </h2>

              <p className="mt-1 text-sm text-secondary">
                Enter your registered email to request another verification link.
              </p>

              <label
                htmlFor="email"
                className="mb-2 mt-5 block text-sm font-medium text-charcoal"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-charcoal outline-none transition-all placeholder:text-stone focus:border-forest focus:ring-2 focus:ring-forest/10"
              />

              <button
                type="button"
                onClick={handleResend}
                disabled={resending || !email.trim()}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {resending ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Sending...
                  </>
                ) : (
                  "Resend verification email"
                )}
              </button>
            </div>

            {message && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 rounded-xl border border-border bg-ivory px-4 py-3 text-sm leading-5 text-secondary"
              >
                {message}
              </div>
            )}

            <p className="border-t border-border pt-6 text-center text-sm text-secondary">
              Already verified?{" "}
              <Link
                to="/login"
                className="font-semibold text-forest transition-colors hover:text-sage"
              >
                Login to your account
              </Link>
            </p>
          </>
        )}
      </section>
    </main>
  );

}

export default VerifyEmailPage;
