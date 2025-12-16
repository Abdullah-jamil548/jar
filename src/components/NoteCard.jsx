import { useState } from "react";

// Color options for notes
const noteColors = {
  purple: { bg: "#e9d5ff", border: "#a78bfa", text: "#6b21a8", color: "#a855f7" },
  blue: { bg: "#dbeafe", border: "#60a5fa", text: "#1e3a8a", color: "#3b82f6" },
  green: { bg: "#d1fae5", border: "#34d399", text: "#065f46", color: "#10b981" },
  yellow: { bg: "#fef3c7", border: "#fbbf24", text: "#92400e", color: "#f59e0b" },
  pink: { bg: "#fce7f3", border: "#f472b6", text: "#9f1239", color: "#ec4899" },
  red: { bg: "#fee2e2", border: "#f87171", text: "#991b1b", color: "#ef4444" },
  orange: { bg: "#ffedd5", border: "#fb923c", text: "#9a3412", color: "#f97316" },
  indigo: { bg: "#e0e7ff", border: "#818cf8", text: "#3730a3", color: "#6366f1" }
};

export default function NoteCard({ note, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(note.text);
  const [editColor, setEditColor] = useState(note.color || "purple");

  const colorStyle = noteColors[note.color] || noteColors.purple;

  const saveEdit = () => {
    onEdit(note.id, editText, editColor);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditText(note.text);
    setEditColor(note.color || "purple");
    setIsEditing(false);
  };

  return (
    <div style={{
      background: colorStyle.bg,
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
      marginBottom: "15px",
      borderLeft: `6px solid ${colorStyle.border}`,
      transition: "all 0.3s ease",
      animation: "slideIn 0.4s ease-out"
    }}>
      {isEditing ? (
        <div>
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: `2px solid ${colorStyle.border}`,
              fontSize: "1rem",
              minHeight: "80px",
              fontFamily: "inherit",
              background: "white"
            }}
          />
          
          {/* Color Picker for Edit - Circles */}
          <div style={{ marginTop: "15px", marginBottom: "15px" }}>
            <p style={{ 
              fontSize: "0.9rem", 
              color: colorStyle.text, 
              fontWeight: "600",
              marginBottom: "10px" 
            }}>
              Choose Color:
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {Object.keys(noteColors).map((colorKey) => (
                <div
                  key={colorKey}
                  onClick={() => setEditColor(colorKey)}
                  style={{
                    position: "relative",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: noteColors[colorKey].color,
                    border: editColor === colorKey 
                      ? `3px solid ${colorStyle.border}` 
                      : "3px solid transparent",
                    boxShadow: editColor === colorKey 
                      ? "0 4px 15px rgba(0, 0, 0, 0.3)" 
                      : "0 2px 8px rgba(0, 0, 0, 0.15)",
                    transition: "all 0.2s ease",
                    transform: editColor === colorKey ? "scale(1.1)" : "scale(1)"
                  }}></div>
                  {editColor === colorKey && (
                    <div style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      color: "white",
                      fontSize: "1.2rem",
                      fontWeight: "bold",
                      pointerEvents: "none"
                    }}>
                      ✓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={saveEdit}
              style={{
                flex: 1,
                padding: "10px",
                background: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "0.95rem"
              }}
            >
              ✓ Save
            </button>
            <button
              onClick={cancelEdit}
              style={{
                flex: 1,
                padding: "10px",
                background: "#6b7280",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "0.95rem"
              }}
            >
              ✕ Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <p style={{
            fontSize: "1.1rem",
            color: colorStyle.text,
            marginBottom: "15px",
            lineHeight: "1.6",
            fontWeight: "500"
          }}>
            {note.text}
          </p>
          
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "15px"
          }}>
            <span style={{
              fontSize: "0.85rem",
              color: "#6b7280",
              fontStyle: "italic"
            }}>
              {note.createdAt || new Date().toLocaleString()}
            </span>
            
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  padding: "8px 16px",
                  background: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                  transition: "all 0.2s ease"
                }}
                onMouseOver={(e) => e.target.style.background = "#2563eb"}
                onMouseOut={(e) => e.target.style.background = "#3b82f6"}
              >
                ✏️ Edit
              </button>
              
              <button
                onClick={() => onDelete(note.id)}
                style={{
                  padding: "8px 16px",
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                  transition: "all 0.2s ease"
                }}
                onMouseOver={(e) => e.target.style.background = "#dc2626"}
                onMouseOut={(e) => e.target.style.background = "#ef4444"}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}