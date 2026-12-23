import { useState, type SubmitEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { resetPassword } from "../../../api/auth.api";

function ResetPasswordPage() {
  const { hash } = useLocation();
  const token = new URLSearchParams(hash.slice(1)).get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token) return;
    if (password !== confirm) return setError("Passwords don't match.");
    setError("");
    setSubmitting(true);
    try {
      await resetPassword({ token, password });
      setDone(true);
    } catch (err) {
      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message ?? "Couldn't reach the server."
          : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) return <p>Invalid link. <Link to="/forgot-password">Request a new one</Link></p>;
  if (done) return <p>Password reset. <Link to="/login">Log in</Link></p>;

  return (
    <form onSubmit={handleSubmit}>
      <h1>Reset password</h1>
      <input type="password" value={password} required placeholder="New password"
        autoComplete="new-password" onChange={(e) => setPassword(e.target.value)} />
      <input type="password" value={confirm} required placeholder="Confirm password"
        autoComplete="new-password" onChange={(e) => setConfirm(e.target.value)} />
      {error && <p role="alert">{error}</p>}
      <button disabled={submitting}>{submitting ? "Saving..." : "Reset password"}</button>
    </form>
  );
}

export default ResetPasswordPage;