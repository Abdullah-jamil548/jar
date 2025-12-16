import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";

// Available colors for notes
const noteColors = {
  purple: { name: "Purple", bg: "#e9d5ff", hover: "#d8b4fe" },
  blue: { name: "Blue", bg: "#dbeafe", hover: "#bfdbfe" },
  green: { name: "Green", bg: "#d1fae5", hover: "#a7f3d0" },
  yellow: { name: "Yellow", bg: "#fef3c7", hover: "#fde68a" },
  pink: { name: "Pink", bg: "#fce7f3", hover: "#fbcfe8" },
  red: { name: "Red", bg: "#fee2e2", hover: "#fecaca" },
  orange: { name: "Orange", bg: "#ffedd5", hover: "#fed7aa" },
  indigo: { name: "Indigo", bg: "#e0e7ff", hover: "#c7d2fe" }
};

export default function Notes() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [selectedColor, setSelectedColor] = useState("purple");
  const [successMsg, setSuccessMsg] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchNotes = async () => {
    const snap = await getDocs(collection(db, "notes"));
    const fetchedNotes = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    setNotes(fetchedNotes);
  };

  const addNote = async () => {
    if (note.trim() === "") {
      alert("Please write something!");
      return;
    }
    
    await addDoc(collection(db, "notes"), {
      text: note,
      color: selectedColor,
      userId: auth.currentUser.uid,
      createdAt: new Date().toLocaleString()
    });
    
    setNote("");
    setSelectedColor("purple");
    fetchNotes();
    showSuccess("Note added successfully! 🎉");
  };

  const editNote = async (id, newText, newColor) => {
    await updateDoc(doc(db, "notes", id), {
      text: newText,
      color: newColor
    });
    fetchNotes();
    showSuccess("Note updated! ✏️");
  };

  const delNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
    fetchNotes();
    showSuccess("Note deleted! 🗑️");
  };

  const showSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const filteredNotes = filter === "all" 
    ? notes 
    : notes.filter(n => n.color === filter);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      position: "relative"
    }}>
      <Navbar />
      
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "40px 20px"
      }}>
        {/* Success Message */}
        {successMsg && (
          <div style={{
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "white",
            padding: "18px 25px",
            borderRadius: "15px",
            marginBottom: "30px",
            textAlign: "center",
            fontWeight: "600",
            fontSize: "1.05rem",
            boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)",
            animation: "slideDown 0.4s ease-out"
          }}>
            <style>
              {`
                @keyframes slideDown {
                  from {
                    opacity: 0;
                    transform: translateY(-20px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
              `}
            </style>
            {successMsg}
          </div>
        )}

        {/* Stats Card */}
        <div style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
          marginBottom: "30px",
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: "20px"
        }}>
          {[
            { icon: "📝", label: "Total Notes", value: notes.length },
            { icon: "🎨", label: "Colors Used", value: new Set(notes.map(n => n.color)).size },
            { icon: "⭐", label: "This Week", value: notes.filter(n => {
              const noteDate = new Date(n.createdAt);
              const weekAgo = new Date();
              weekAgo.setDate(weekAgo.getDate() - 7);
              return noteDate > weekAgo;
            }).length }
          ].map((stat, idx) => (
            <div key={idx} style={{
              textAlign: "center",
              flex: "1",
              minWidth: "150px"
            }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "8px" }}>
                {stat.icon}
              </div>
              <div style={{
                fontSize: "2rem",
                fontWeight: "800",
                color: "#667eea",
                marginBottom: "5px"
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: "0.95rem",
                color: "#666",
                fontWeight: "600"
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Add Note Section */}
        <div style={{
          background: "white",
          padding: "35px",
          borderRadius: "25px",
          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.1)",
          marginBottom: "35px"
        }}>
          <h3 style={{
            fontSize: "1.8rem",
            marginBottom: "25px",
            color: "#333",
            fontWeight: "800",
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}>
            <span style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              padding: "10px",
              borderRadius: "12px",
              display: "inline-flex"
            }}>
              <span style={{ fontSize: "1.5rem" }}>✏️</span>
            </span>
            Create New Note
          </h3>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write your amazing note here..."
            style={{
              width: "100%",
              padding: "18px",
              borderRadius: "15px",
              border: "2px solid #e5e7eb",
              fontSize: "1.05rem",
              minHeight: "120px",
              fontFamily: "inherit",
              resize: "vertical",
              transition: "all 0.3s ease",
              lineHeight: "1.6"
            }}
            onFocus={(e) => {
              e.target.style.border = "2px solid #667eea";
              e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
            }}
            onBlur={(e) => {
              e.target.style.border = "2px solid #e5e7eb";
              e.target.style.boxShadow = "none";
            }}
          />

          {/* Color Picker */}
          <div style={{ marginTop: "25px", marginBottom: "25px" }}>
            <p style={{
              fontSize: "1.05rem",
              fontWeight: "700",
              color: "#333",
              marginBottom: "15px",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}>
              <span>🎨</span> Choose Color:
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
              gap: "12px"
            }}>
              {Object.keys(noteColors).map((colorKey) => (
                <button
                  key={colorKey}
                  onClick={() => setSelectedColor(colorKey)}
                  style={{
                    padding: "15px 20px",
                    borderRadius: "12px",
                    background: noteColors[colorKey].bg,
                    border: selectedColor === colorKey 
                      ? "3px solid #667eea" 
                      : "2px solid transparent",
                    cursor: "pointer",
                    fontWeight: selectedColor === colorKey ? "800" : "600",
                    fontSize: "1rem",
                    transition: "all 0.2s ease",
                    transform: selectedColor === colorKey ? "scale(1.05)" : "scale(1)",
                    boxShadow: selectedColor === colorKey 
                      ? "0 8px 20px rgba(102, 126, 234, 0.3)" 
                      : "0 2px 8px rgba(0, 0, 0, 0.1)"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = noteColors[colorKey].hover;
                    if (selectedColor !== colorKey) {
                      e.target.style.transform = "scale(1.05)";
                    }
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = noteColors[colorKey].bg;
                    if (selectedColor !== colorKey) {
                      e.target.style.transform = "scale(1)";
                    }
                  }}
                >
                  {noteColors[colorKey].name}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={addNote}
            style={{
              width: "100%",
              padding: "18px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "15px",
              fontSize: "1.2rem",
              fontWeight: "800",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)",
              letterSpacing: "0.5px"
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 15px 40px rgba(102, 126, 234, 0.5)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 10px 30px rgba(102, 126, 234, 0.4)";
            }}
          >
            ➕ Add Note
          </button>
        </div>

        {/* Filter Section */}
        <div style={{
          background: "white",
          padding: "20px 25px",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.08)",
          marginBottom: "30px",
          display: "flex",
          alignItems: "center",
          gap: "15px",
          flexWrap: "wrap"
        }}>
          <span style={{
            fontSize: "1rem",
            fontWeight: "700",
            color: "#333"
          }}>
            🔍 Filter:
          </span>
          <button
            onClick={() => setFilter("all")}
            style={{
              padding: "10px 20px",
              borderRadius: "10px",
              background: filter === "all" ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "#f3f4f6",
              color: filter === "all" ? "white" : "#333",
              border: "none",
              cursor: "pointer",
              fontWeight: "600",
              transition: "all 0.2s ease"
            }}
          >
            All Notes
          </button>
          {Object.keys(noteColors).map(colorKey => (
            <button
              key={colorKey}
              onClick={() => setFilter(colorKey)}
              style={{
                padding: "10px 20px",
                borderRadius: "10px",
                background: filter === colorKey ? noteColors[colorKey].bg : "#f3f4f6",
                border: filter === colorKey ? "2px solid #667eea" : "none",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.2s ease"
              }}
            >
              {noteColors[colorKey].name}
            </button>
          ))}
        </div>

        {/* Notes List */}
        <div>
          <h3 style={{
            fontSize: "1.8rem",
            marginBottom: "25px",
            color: "#333",
            fontWeight: "800",
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}>
            <span style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              padding: "10px",
              borderRadius: "12px",
              display: "inline-flex"
            }}>
              <span style={{ fontSize: "1.5rem" }}>📚</span>
            </span>
            {filter === "all" ? `All Notes (${filteredNotes.length})` : `${noteColors[filter].name} Notes (${filteredNotes.length})`}
          </h3>

          {filteredNotes.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "80px 20px",
              background: "white",
              borderRadius: "25px",
              boxShadow: "0 15px 40px rgba(0, 0, 0, 0.08)"
            }}>
              <div style={{ 
                fontSize: "5rem", 
                marginBottom: "20px",
                opacity: 0.5
              }}>
                📝
              </div>
              <h3 style={{ 
                color: "#666", 
                fontSize: "1.5rem",
                fontWeight: "700",
                marginBottom: "10px"
              }}>
                {filter === "all" ? "No notes yet!" : `No ${noteColors[filter].name.toLowerCase()} notes yet!`}
              </h3>
              <p style={{ 
                color: "#999", 
                fontSize: "1.05rem"
              }}>
                {filter === "all" 
                  ? "Create your first colorful note above" 
                  : `Try creating a ${noteColors[filter].name.toLowerCase()} note or switch filters`
                }
              </p>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "20px"
            }}>
              {filteredNotes.map((n) => (
                <NoteCard
                  key={n.id}
                  note={n}
                  onDelete={delNote}
                  onEdit={editNote}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          textAlign: "center",
          marginTop: "60px",
          paddingTop: "30px",
          borderTop: "2px solid rgba(0, 0, 0, 0.1)"
        }}>
          <p style={{
            color: "#666",
            fontSize: "1.05rem",
            fontWeight: "600"
          }}>
            Developed with 💜 by{" "}
            <span style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: "800",
              fontSize: "1.2rem"
            }}>
              Amna
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}