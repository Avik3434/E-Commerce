import { useState, type SubmitEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import "../../../styles/auth/AuthAnimation.css"
import { useAuth } from "../hooks/useAuth";
import { AuthIllustration } from "../components/AuthIllustration";
import { InputBox } from "../components/InputBox";
import { AuthButton } from "../components/AuthButton";
import PrivacyPolicyPage from "../../../pages/legal/PrivacyPolicy";
import TermsOfUsePage from "../../../pages/legal/TermsOfService";

function LoginPage() {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page-enter min-h-screen bg-[#F7F5EF] px-4 py-5 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto grid min-h-[620px] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_2px_20px_rgba(37,42,36,0.07)] lg:grid-cols-2">

        <section className="relative hidden overflow-hidden lg:block [&>*]:!absolute [&>*]:!inset-0 [&>*]:!m-0 [&>*]:!max-h-none [&>*]:!max-w-none [&>*]:!p-0 [&_img]:!h-full [&_img]:!w-full [&_img]:!max-h-none [&_img]:!max-w-none [&_img]:!object-cover">
          <AuthIllustration />
        </section>

        {/* Login Form Panel */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="w-full max-w-md">

            {/* Logo and Heading */}
            <div className="mb-8">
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

              <h1 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Welcome back!
              </h1>

              <p className="mt-2 text-sm text-secondary">
                Sign in to continue shopping with us.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              <InputBox
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail size={18} />}
                autoComplete="email"
                required
              />

              <InputBox
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock size={18} />}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-stone transition-colors hover:text-forest"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                }
                autoComplete="current-password"
                required
              />

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-forest transition-colors hover:text-sage"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Privacy Policy Checkbox */}
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-secondary">
                <input
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-forest"
                />

                <span>
                  I agree to the{" "}
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-forest hover:underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/terms"
                    className="font-semibold text-forest hover:underline"
                  >
                    Terms of Service
                  </Link>.
                </span>
              </label>

              {/* Error */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </p>
              )}

              {/* Submit */}
              <AuthButton
                type="submit"
                bgColor="#2F5D3A"
                textColor="#FFFFFF"
                isLoading={submitting}
              >
                Sign In
              </AuthButton>
            </form>

            {/* Register Link */}
            <p className="mt-8 text-center text-sm text-secondary">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-forest transition-colors hover:text-sage"
              >
                Create an account
              </Link>
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;
