import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const login = async () => {
    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      nav("/notes");
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{
          textAlign: "center",
          marginBottom: "30px"
        }}>
          <div style={{
            fontSize: "3rem",
            marginBottom: "10px"
          }}>
            🔐
          </div>
          <h2>Welcome Back</h2>
          <p style={{ color: "#666", fontSize: "0.95rem" }}>
            Login to your account
          </p>
        </div>

        <input
          type="email"
          placeholder="📧 Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="🔒 Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && login()}
        />
        <button 
          onClick={login}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        
        <p className="text-center mt-10">
          Don't have an account?{" "}
          <span onClick={() => nav("/signup")}>
            Sign up here
          </span>
        </p>
      </div>
    </div>
  );
}