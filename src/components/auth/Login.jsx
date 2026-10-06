import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
  e.preventDefault();

  setError("");

  if (!email || !password) {
    setError("Please enter your email and password.");
    return;
  }

  if (!email.includes("@")) {
    setError("Please enter a valid email address.");
    return;
  }

  // Temporary frontend login
  // Real authentication will be connected to Neon later.
  navigate("/");
};
  return (
    <main className="auth-page">

      {/* BACK TO WEBSITE */}

      <button
        className="auth-back-button"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} />
        <span>Back to website</span>
      </button>

      <div className="auth-container">

        {/* LEFT SIDE */}

        <section className="auth-brand">

          <img
            src="/images/logo.png"
            alt="Brand Surge"
            className="auth-logo"
          />

          <div className="auth-brand-content">
            <p className="auth-eyebrow">
              WELCOME BACK
            </p>

            <h1>
              Good merch
              <br />
              starts here.
            </h1>

            <p>
              Sign in to your Brand Surge account
              and keep your merch journey moving.
            </p>
          </div>

        </section>

        {/* RIGHT SIDE */}

        <section className="auth-card">

          <div className="auth-header">

            <h2>Sign in</h2>

            <p>
              Don't have an account?{" "}
              <Link to="/signup">
                Create account
              </Link>
            </p>

          </div>

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}

            <div className="auth-field">

              <label htmlFor="login-email">
                Email address
              </label>

              <input
                id="login-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />

            </div>

            {/* PASSWORD */}

            <div className="auth-field">

              <div className="auth-label-row">

                <label htmlFor="login-password">
                  Password
                </label>

                <Link to="/forgot-password">
                  Forgot password?
                </Link>

              </div>

              <div className="password-wrapper">

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {/* ERROR */}

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="auth-submit"
            >
              Sign in
            </button>

          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          {/* SOCIAL LOGIN */}

          <div className="social-auth">

            <button
              type="button"
              className="social-button"
            >
              <span className="google-icon">
                G
              </span>

              Continue with Google
            </button>

            <button
              type="button"
              className="social-button"
            >
              <span className="apple-icon">
                
              </span>

              Continue with Apple
            </button>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Login;