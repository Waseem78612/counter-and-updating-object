import { useState } from "react";

export default function CounterTracker() {
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  async function handleClick() {
    setPending((p) => p + 1);
    await delay(3000);
    setPending((p) => p - 1);
    setCompleted((c) => c + 1);
  }

  return (
    <div
      className="counter-tracker"
      style={{
        backgroundColor: "#1e1e1e",
        color: "#ffffff",
        padding: "25px",
        width: "400px",
        borderRadius: "12px",
        margin: "auto",
        border: "1px solid #333",
        boxShadow: "0 8px 25px rgba(0, 0, 0, 0.3)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <h1
        style={{
          color: "#ffffff",
          textAlign: "center",
          marginTop: "0",
          marginBottom: "20px",
          fontSize: "28px",
          fontWeight: "600",
        }}
      >
        Counter App
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "25px",
          gap: "20px",
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "#2a2a2a",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
            border: "1px solid #3a3a3a",
          }}
        >
          <div
            style={{
              color: "#a0a0a0",
              fontSize: "14px",
              fontWeight: "500",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Pending
          </div>
          <div
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#f59e0b",
            }}
          >
            {pending}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: "#2a2a2a",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
            border: "1px solid #3a3a3a",
          }}
        >
          <div
            style={{
              color: "#a0a0a0",
              fontSize: "14px",
              fontWeight: "500",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Completed
          </div>
          <div
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#10b981",
            }}
          >
            {completed}
          </div>
        </div>
      </div>

      <button
        onClick={handleClick}
        style={{
          width: "100%",
          padding: "16px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "18px",
          fontWeight: "600",
          cursor: "pointer",
          transition: "all 0.3s ease",
          textTransform: "uppercase",
          letterSpacing: "1px",
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#2563eb";
          e.target.style.transform = "translateY(-2px)";
          e.target.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.4)";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "#3b82f6";
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "none";
        }}
        onMouseDown={(e) => {
          e.target.style.backgroundColor = "#1d4ed8";
          e.target.style.transform = "translateY(0)";
        }}
      >
        Buy Now
      </button>
    </div>
  );
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
