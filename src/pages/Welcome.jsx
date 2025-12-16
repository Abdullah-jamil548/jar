import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const nav = useNavigate();

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      position: "relative",
      overflow: "hidden",
      padding: "20px"
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
        borderRadius: "50%",
        top: "-150px",
        right: "-150px",
        animation: "float 8s ease-in-out infinite"
      }}></div>
      
      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
        borderRadius: "50%",
        bottom: "-100px",
        left: "-100px",
        animation: "float 6s ease-in-out infinite reverse"
      }}></div>

      <div style={{
        position: "absolute",
        width: "300px",
        height: "300px",
        background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
        borderRadius: "50%",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        animation: "pulse 4s ease-in-out infinite"
      }}></div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-30px) rotate(5deg); }
          }
          @keyframes pulse {
            0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
            50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.3; }
          }
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>

      {/* Main Content */}
      <div style={{
        position: "relative",
        zIndex: 10,
        textAlign: "center",
        maxWidth: "800px",
        animation: "slideUp 1s ease-out"
      }}>
        {/* Icon with glow effect */}
        <div style={{
          display: "inline-block",
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(10px)",
          padding: "30px",
          borderRadius: "30px",
          marginBottom: "30px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          animation: "float 3s ease-in-out infinite"
        }}>
          <div style={{
            fontSize: "5rem",
            filter: "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))"
          }}>
            📝
          </div>
        </div>
        
        {/* Title */}
        <h1 style={{
          fontSize: "4rem",
          marginBottom: "20px",
          fontWeight: "900",
          color: "white",
          textShadow: "0 4px 30px rgba(0, 0, 0, 0.4)",
          letterSpacing: "2px",
          lineHeight: "1.2",
          animation: "fadeIn 1.2s ease-out"
        }}>
          Notes Hub
        </h1>
        
        {/* Subtitle */}
        <p style={{
          fontSize: "1.4rem",
          marginBottom: "20px",
          color: "rgba(255, 255, 255, 0.95)",
          fontWeight: "400",
          lineHeight: "1.8",
          maxWidth: "600px",
          margin: "0 auto 40px",
          animation: "fadeIn 1.5s ease-out"
        }}>
          Your thoughts deserve a beautiful home. 
          <br />
          Capture, organize, and never forget.
        </p>

        {/* Features List */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginBottom: "50px",
          flexWrap: "wrap",
          animation: "fadeIn 1.8s ease-out"
        }}>
          {[
            { icon: "🎨", text: "Colorful Notes" },
            { icon: "🔒", text: "Secure & Private" },
            { icon: "⚡", text: "Lightning Fast" }
          ].map((feature, index) => (
            <div key={index} style={{
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              padding: "15px 25px",
              borderRadius: "15px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)"
            }}>
              <span style={{ fontSize: "1.5rem" }}>{feature.icon}</span>
              <span style={{ 
                color: "white", 
                fontWeight: "600",
                fontSize: "1rem"
              }}>
                {feature.text}
              </span>
            </div>
          ))}
        </div>
        
        {/* CTA Button */}
        <div style={{
          animation: "fadeIn 2s ease-out"
        }}>
          <button
            onClick={() => nav("/signup")}
            style={{
              padding: "20px 60px",
              fontSize: "1.3rem",
              background: "white",
              color: "#667eea",
              border: "none",
              borderRadius: "15px",
              cursor: "pointer",
              fontWeight: "800",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
              transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              letterSpacing: "1px"
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-8px) scale(1.05)";
              e.target.style.boxShadow = "0 15px 50px rgba(0, 0, 0, 0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0) scale(1)";
              e.target.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.3)";
            }}
          >
            Get Started 🚀
          </button>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        position: "absolute",
        bottom: "30px",
        left: "50%",
        transform: "translateX(-50%)",
        color: "white",
        fontSize: "1rem",
        opacity: 0.9,
        zIndex: 10,
        textAlign: "center",
        animation: "fadeIn 2.5s ease-out"
      }}>
        <p style={{ 
          margin: 0,
          fontWeight: "500",
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)"
        }}>
          Developed with 💜 by{" "}
          <span style={{
            fontWeight: "800",
            fontSize: "1.2rem",
            letterSpacing: "1px"
          }}>
            Amnaaaaaaaaaa
          </span>
        </p>
      </div>
    </div>
  );
}