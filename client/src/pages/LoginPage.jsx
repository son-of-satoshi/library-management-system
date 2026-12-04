import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";
const TOKEN_KEY = "token";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { mergeReadingList } = useReadingList();
  const redirectTo = location.state?.from?.pathname || "/";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.message || "Invalid email or password.");
        return;
      }

      const token = data.access_token || data.accessToken || data.token;
      if (!token) {
        setError("Login succeeded, but no token was returned by the server.");
        return;
      }

      localStorage.setItem(TOKEN_KEY, token);

      try {
        const guestListRaw = localStorage.getItem("reading_list");
        const guestList = guestListRaw ? JSON.parse(guestListRaw) : [];
        if (Array.isArray(guestList) && guestList.length > 0) {
          mergeReadingList(guestList);
        }
      } catch {
        // Ignore malformed localStorage data during merge
      }

      navigate(redirectTo, { replace: true });
    } catch {
      setError("Unable to reach the authentication server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p>
        Need an account? <Link to="/register">Register</Link>
      </p>
    </main>
  );
}