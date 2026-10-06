import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";

import "./ForgotPassword.css";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Something went wrong. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Forgot password request failed:", error);

      setError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="forgot-page">
      <button
        className="forgot-back-button"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} />
        <span>Back to website</span>
      </button>

      <div className="forgot-container">
        <section className="forgot-brand">
          <img
            src="/images/logo.png"
            alt="Brand Surge"
            className="forgot-logo"
          />

          <div className="forgot-brand-content">
            <p className="forgot-eyebrow">WELCOME BACK</p>

            <h1>
              Get back
              <br />
              to your account.
            </h1>

            <p>
              No worries. Enter your email and we'll help
              you get back into your Brand Surge account.
            </p>
          </div>
        </section>

        <section className="forgot-card">
          {!submitted ? (
            <>
              <div className="forgot-header">
                <div className="forgot-icon">
                  <Mail size={24} />
                </div>

                <h2>Forgot password?</h2>

                <p>
                  Enter the email address connected to your
                  account and we'll help you reset your
                  password.
                </p>
              </div>

              <form
                className="forgot-form"
                onSubmit={handleSubmit}
              >
                <div className="forgot-field">
                  <label htmlFor="forgot-email">
                    Email address
                  </label>

                  <input
                    id="forgot-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    autoComplete="email"
                    disabled={loading}
                  />
                </div>

                {error && (
                  <div className="forgot-error">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="forgot-submit"
                  disabled={loading}
                >
                  {loading
                    ? "Sending..."
                    : "Send reset link"}
                </button>
              </form>

              <div className="forgot-login-link">
                Remember your password?{" "}
                <Link to="/login">
                  Sign in
                </Link>
              </div>
            </>
          ) : (
            <div className="forgot-success">
              <div className="forgot-success-icon">
                <CheckCircle size={42} />
              </div>

              <h2>Check your email</h2>

              <p>
                If an account exists with this email,
                we've sent a password reset link.
              </p>

              <p className="forgot-success-note">
                The reset link will expire in 15 minutes.
              </p>

              <button
                className="forgot-submit"
                onClick={() => navigate("/login")}
              >
                Back to login
              </button>

              <button
                className="forgot-resend"
                onClick={() => {
                  setSubmitted(false);
                  setError("");
                  setEmail("");
                }}
              >
                Use another email
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ForgotPassword;