import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();

  const logout = async () => {
    try {
      await signOut(auth);
      nav("/login");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "10px"
      }}>
        <span style={{ fontSize: "2rem" }}>📝</span>
        <h2 style={{
          margin: 0,
          fontSize: "1.8rem",
          fontWeight: "bold",
          letterSpacing: "1px"
        }}>
          Notes Hub
        </h2>
      </div>
      
      <button 
        onClick={logout} 
        style={{
          background: "white",
          color: "#667eea",
          padding: "10px 25px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "1rem",
          transition: "all 0.3s ease",
          boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2)"
        }}
        onMouseOver={(e) => {
          e.target.style.transform = "translateY(-2px)";
          e.target.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.3)";
        }}
        onMouseOut={(e) => {
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.2)";
        }}
      >
        Logout
      </button>
    </nav>
  );
}