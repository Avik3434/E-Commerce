import { useState, type SubmitEvent } from "react"
import { Link } from 'react-router-dom'
import { register as RegisterApi } from "../../../api/auth.api"

function RegisterPage() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("")
    setSuccess("")

    if (password !== confirmPassword) {
      setError("Passwords do not match!")
      return;
    }
    setSubmitting(true)

    try {
      const result = await RegisterApi({
        firstName,
        lastName,
        email,
        ...(phone.trim() ? { phone: phone.trim() } : {}),
        password,
      }
      )

      setSuccess(
        result.message || "Registration successful. Please check your email to verify your account."
      );

      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");

    } catch (err: unknown) {
      setError("Registration failed. Please try again.")
    } finally {
      setSubmitting(false);
    }

  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <section className="w-full max-w-2xl border border-gray-300 rounded-lg p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold">Create Account</h1>
          <p className="mt-2 text-sm">
            Enter your details to create an account.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div className="grid gap-2">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="given-name"
                required
                className="w-full min-w-0 border border-gray-400 rounded-md p-3"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                autoComplete="family-name"
                required
                className="w-full min-w-0 border border-gray-400 rounded-md p-3"
              />
            </div>

            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full min-w-0 border border-gray-400 rounded-md p-3"
              />
            </div>

            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor="phone">Phone (Optional)</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                className="w-full min-w-0 border border-gray-400 rounded-md p-3"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
                className="w-full min-w-0 border border-gray-400 rounded-md p-3"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
                className="w-full min-w-0 border border-gray-400 rounded-md p-3"
              />
            </div>

          </div>

          {error && (
            <p role="alert" className="mt-4">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="mt-4">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-6 border border-gray-400 rounded-md p-3 disabled:opacity-50"
          >
            {submitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="underline">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage