
import { useState } from "react";
import { loginUser, registerUser } from "../services/auth";

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("CITIZEN");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const switchMode = (registerMode) => {
    setIsRegister(registerMode);
    setError("");
    setSuccess("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isRegister) {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }

        if (!["CITIZEN", "FIELD_RESPONDER"].includes(role)) {
          throw new Error("Invalid registration role.");
        }

        await registerUser({
          username,
          password,
          role,
        });

        setSuccess("Registration successful! Please sign in.");
        setPassword("");
        setConfirmPassword("");
        setIsRegister(false);
      } else {
        const user = await loginUser({ username, password });

        if (!["ADMIN", "CITIZEN", "FIELD_RESPONDER"].includes(user.role)) {
          throw new Error("Unsupported account role.");
        }

        onLogin(user);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        (isRegister ? "Registration failed." : "Login failed.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">🚨</div>

        <h1>RescueConnect</h1>

        <h2>{isRegister ? "Create Your Account" : "Welcome Back"}</h2>

        <p className="login-subtitle">
          Your safety is our priority.
          <br />
          {isRegister
            ? "Register to access the emergency response portal."
            : "Sign in to your emergency response portal."}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={!isRegister ? "active" : ""}
            onClick={() => switchMode(false)}
          >
            Sign In
          </button>

          <button
            type="button"
            className={isRegister ? "active" : ""}
            onClick={() => switchMode(true)}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            autoComplete="username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            required
          />

          {isRegister && (
            <>
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
              />

              <label>Register As</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="CITIZEN">Client</option>
                <option value="FIELD_RESPONDER">Field Responder</option>
              </select>
            </>
          )}

          {error && <p className="error">{error}</p>}

          {success && <p className="auth-success">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isRegister
                ? "Create Account →"
                : "Sign In →"}
          </button>
        </form>

        <div className="login-footer">
          Emergency Response Management System
        </div>

      </div>
    </div>
  );
}
