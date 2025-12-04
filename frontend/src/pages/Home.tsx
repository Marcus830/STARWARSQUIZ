import React from "react";
import { useNavigate } from "react-router-dom";

// Home page component for the Star Wars Quiz application
export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        margin: 0,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
      }}
    >
      {/* Background Video */}
      <video
        src="/videoplayback.mp4" // ✅ from public/
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          textAlign: "center",
          maxWidth: "700px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <h1
          style={{
            fontSize: "3.5rem",
            marginBottom: "10px",
            textShadow: "0 0 20px #ffd700",
          }}
        >
          ⭐ STAR WARS QUIZ ⭐
        </h1>
        <p
          style={{ fontSize: "1.2rem", color: "#ffd700", marginBottom: "20px" }}
        >
          Test your knowledge of the galaxy far, far away
        </p>

        <div
          style={{
            background: "rgba(255, 215, 0, 0.1)",
            padding: "30px",
            borderRadius: "10px",
            border: "2px solid #ffd700",
            marginBottom: "30px",
          }}
        >
          <p
            style={{
              fontSize: "1rem",
              lineHeight: "1.8",
              marginBottom: "20px",
            }}
          >
            Challenge yourself with trivia from all Star Wars eras. Answer
            correctly to prove you're a true Jedi Master!
          </p>
        </div>

        <button
          onClick={() => navigate("/quiz")}
          style={{
            padding: "15px 40px",
            fontSize: "1.2rem",
            background: "#ffd700",
            color: "#000",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}
