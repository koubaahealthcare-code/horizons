import { useEffect, useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { useUserRole } from "../auth/useUserRole";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const nav = useNavigate();
  const { loading, user, role, error: roleError } = useUserRole();

  useEffect(() => {
    if (loading) return;
    if (!user) return;

    if (role === "admin") nav("/admin", { replace: true });
    else if (role === "practitioner") nav("/schedule", { replace: true });
    else setMsg(`Logged in ✅ but role is missing. UID = ${user.uid}`);
  }, [loading, user, role, nav]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("Signing in…");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setMsg("Signed in ✅ loading role…");
    } catch (err) {
      setMsg("");
      setError(err?.message || "Login failed");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "white", color: "black", padding: 40 }}>
      <div style={{ maxWidth: 420, margin: "40px auto" }}>
        <h1 style={{ fontSize: 26, marginBottom: 12 }}>Login</h1>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            style={{ width: "100%", padding: 10, marginTop: 6 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />

          <div style={{ marginTop: 14 }}>
            <label>Password</label>
            <input
              type="password"
              style={{ width: "100%", padding: 10, marginTop: 6 }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button type="submit" style={{ marginTop: 18, width: "100%", padding: 10 }}>
            Sign In
          </button>
        </form>

        {msg && <p style={{ marginTop: 14 }}>{msg}</p>}
        {error && <p style={{ marginTop: 14, color: "red" }}>{error}</p>}
        {roleError && (
          <p style={{ marginTop: 14, color: "red" }}>
            Role read error: {String(roleError?.message || roleError)}
          </p>
        )}
      </div>
    </div>
  );
}
