import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const signup = async () => {
    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }
    
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setSuccess(true);
      setTimeout(() => nav("/login"), 2000);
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
            👤
          </div>
          <h2>Create Account</h2>
          <p style={{ color: "#666", fontSize: "0.95rem" }}>
            Join Notes Hub today!
          </p>
        </div>

        {success ? (
          <div className="success-message">
            <p style={{ margin: 0, fontSize: "1.1rem" }}>
              ✓ Account created successfully!
            </p>
            <p style={{ margin: "10px 0 0 0", fontSize: "0.95rem" }}>
              Redirecting to login...
            </p>
          </div>
        ) : (
          <>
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
            />
            <button 
              onClick={signup}
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
            
            <p className="text-center mt-10">
              Already have an account?{" "}
              <span onClick={() => nav("/login")}>
                Login here
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}