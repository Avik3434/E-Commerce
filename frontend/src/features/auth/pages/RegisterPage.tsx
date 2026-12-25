import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, MailCheck, Phone, User } from "lucide-react";

import { register as registerApi } from "../../../api/auth.api";
import "../../../styles/auth/AuthAnimation.css";
import { AuthIllustration } from "../components/RegisterIllustration";
import { InputBox } from "../components/InputBox";
import { AuthButton } from "../components/AuthButton";

const MIN_PASSWORD_LENGTH = 8;

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

type Field = keyof typeof initialForm;

function getErrorMessage(err: unknown) {
  const message = (err as { response?: { data?: { message?: unknown } } })
    ?.response?.data?.message;

  return typeof message === "string"
    ? message
    : "Registration failed. Please try again.";
}

function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const passwordMismatch =
    form.confirmPassword !== "" && form.password !== form.confirmPassword;

  const bind = (field: Field) => ({
    name: field,
    value: form[field],
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;
      setForm((prev) => ({ ...prev, [field]: value }));
      setError("");
    },
  });

  const toggle = (visible: boolean, onToggle: () => void, label: string) => (
    <button
      type="button"
      onClick={onToggle}
      className="text-stone transition-colors hover:text-forest"
      aria-label={`${visible ? "Hide" : "Show"} ${label}`}
    >
      {visible ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();

    if (!firstName || !lastName) {
      setError("Please enter your first and last name.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const result = await registerApi({
        firstName,
        lastName,
        email,
        ...(phone ? { phone } : {}),
        password: form.password,
      });

      setSuccess(
        result.message ||
          "Registration successful. Please check your email to verify your account.",
      );
      setForm(initialForm);
      setAccepted(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page-enter min-h-screen bg-ivory px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto grid min-h-[620px] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_2px_20px_rgba(37,42,36,0.07)] lg:grid-cols-2">
        {/* Illustration panel: fills the whole left half */}
        <section className="relative hidden lg:block">
          <AuthIllustration className="absolute inset-0" />
        </section>

        {/* Form panel */}
        <section className="flex items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex flex-col items-center text-center">
              <img
                src="/images/logo/OnYourDoor.svg"
                alt="OnYourDoor"
                className="mb-2 h-20 w-auto object-contain"
              />
              <p className="text-sm font-medium tracking-wide text-secondary">
                Everything on your door
              </p>
            </div>

            {success ? (
              <div role="status" className="text-center">
                <MailCheck size={40} className="mx-auto text-forest" />
                <h1 className="mt-4 text-2xl font-bold text-charcoal">
                  Check your email
                </h1>
                <p className="mt-2 text-sm text-secondary">{success}</p>
                <Link
                  to="/login"
                  className="mt-6 inline-block text-sm font-semibold text-forest hover:underline"
                >
                  Go to sign in
                </Link>
              </div>
            ) : (
              <>
                <h1 className="text-3xl font-bold tracking-tight text-charcoal">
                  Create your account
                </h1>
                <p className="mt-2 text-sm text-secondary">
                  Sign up to start shopping with us.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputBox
                      {...bind("firstName")}
                      label="First Name"
                      placeholder="First name"
                      leftIcon={<User size={18} />}
                      autoComplete="given-name"
                      required
                    />
                    <InputBox
                      {...bind("lastName")}
                      label="Last Name"
                      placeholder="Last name"
                      leftIcon={<User size={18} />}
                      autoComplete="family-name"
                      required
                    />
                  </div>

                  <InputBox
                    {...bind("email")}
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email"
                    leftIcon={<Mail size={18} />}
                    autoComplete="email"
                    required
                  />

                  <InputBox
                    {...bind("phone")}
                    label="Phone (optional)"
                    type="tel"
                    placeholder="Enter your phone number"
                    leftIcon={<Phone size={18} />}
                    autoComplete="tel"
                  />

                  <InputBox
                    {...bind("password")}
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
                    minLength={MIN_PASSWORD_LENGTH}
                    leftIcon={<Lock size={18} />}
                    rightElement={toggle(
                      showPassword,
                      () => setShowPassword((v) => !v),
                      "password",
                    )}
                    autoComplete="new-password"
                    required
                  />

                  <InputBox
                    {...bind("confirmPassword")}
                    label="Confirm Password"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter your password"
                    error={passwordMismatch ? "Passwords do not match." : undefined}
                    leftIcon={<Lock size={18} />}
                    rightElement={toggle(
                      showConfirm,
                      () => setShowConfirm((v) => !v),
                      "confirm password",
                    )}
                    autoComplete="new-password"
                    required
                  />

                  <label className="flex cursor-pointer items-start gap-2.5 text-sm text-secondary">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-forest"
                    />
                    <span>
                      I agree to the{" "}
                      <Link to="/privacy-policy" className="font-semibold text-forest hover:underline">
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link to="/terms" className="font-semibold text-forest hover:underline">
                        Terms of Service
                      </Link>.
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                      {error}
                    </p>
                  )}

                  <AuthButton type="submit" isLoading={submitting}>
                    Create Account
                  </AuthButton>
                </form>

                <p className="mt-6 text-center text-sm text-secondary">
                  Already have an account?{" "}
                  <Link to="/login" className="font-semibold text-forest transition-colors hover:text-sage">
                    Sign in
                  </Link>
                </p>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default RegisterPage;
