import { useState } from "react";
import { useImmer } from "use-immer";

function Box({ children, color, position, onMove }) {
  const [lastCoordinates, setLastCoordinates] = useState(null);

  function handlePointerDown(e) {
    e.target.setPointerCapture(e.pointerId);
    setLastCoordinates({
      x: e.clientX,
      y: e.clientY,
    });
  }

  function handlePointerMove(e) {
    if (lastCoordinates) {
      setLastCoordinates({
        x: e.clientX,
        y: e.clientY,
      });
      const dx = e.clientX - lastCoordinates.x;
      const dy = e.clientY - lastCoordinates.y;
      onMove(dx, dy);
    }
  }

  function handlePointerUp() {
    setLastCoordinates(null);
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        width: 100,
        height: 100,
        cursor: "grab",
        backgroundColor: color,
        position: "absolute",
        border: "2px solid #333",
        borderRadius: "12px",
        color: "#111",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transform: `translate(${position.x}px, ${position.y}px)`,
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.15)",
        transition: "all 0.2s ease",
        fontWeight: "600",
        fontSize: "16px",
        textShadow: "1px 1px 2px rgba(255, 255, 255, 0.8)",
      }}
      onMouseEnter={(e) => {
        e.target.style.cursor = "grabbing";
        e.target.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.target.style.cursor = "grab";
        e.target.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.15)";
      }}
    >
      {children}
    </div>
  );
}

function Background({ position }) {
  return (
    <div
      style={{
        position: "absolute",
        transform: `translate(${position.x}px, ${position.y}px)`,
        width: 300,
        height: 300,
        backgroundColor: "rgba(59, 130, 246, 0.08)",
        border: "2px dashed rgba(59, 130, 246, 0.3)",
        borderRadius: "16px",
        boxShadow: "inset 0 0 20px rgba(59, 130, 246, 0.1)",
      }}
    />
  );
}

export default function MovingBox() {
  const [shape, updateShape] = useImmer({
    color: "orange",
    position: { x: 0, y: 0 },
  });

  function handleMove(dx, dy) {
    updateShape((draft) => {
      draft.position.x += dx;
      draft.position.y += dy;
    });
  }

  function handleColorChange(e) {
    updateShape((draft) => {
      draft.color = e.target.value;
    });
  }

  function handleReset() {
    updateShape((draft) => {
      draft.position.x = 0;
      draft.position.y = 0;
    });
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        padding: "20px",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#1e293b",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
          border: "1px solid #334155",
          maxWidth: "800px",
          width: "100%",
        }}
      >
        <h1
          style={{
            color: "#ffffff",
            textAlign: "center",
            margin: "0 0 10px 0",
            fontSize: "32px",
            fontWeight: "700",
          }}
        >
          Draggable Color Box
        </h1>
        <h3>Fix The Bug Of Position of Box</h3>
        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            margin: "0 0 30px 0",
            fontSize: "16px",
          }}
        >
          Drag the box and change its color
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginBottom: "30px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, maxWidth: "200px" }}>
            <label
              style={{
                display: "block",
                color: "#cbd5e1",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              Box Color
            </label>
            <select
              value={shape.color}
              onChange={handleColorChange}
              style={{
                width: "100%",
                padding: "12px 16px",
                fontSize: "16px",
                borderRadius: "10px",
                border: "2px solid #475569",
                backgroundColor: "#334155",
                color: "#ffffff",
                cursor: "pointer",
                outline: "none",
                transition: "all 0.3s ease",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#3b82f6";
                e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#475569";
                e.target.style.boxShadow = "none";
              }}
            >
              <option value="orange">Orange 🟠</option>
              <option value="lightpink">Light Pink 🎀</option>
              <option value="aliceblue">Alice Blue 🔵</option>
              <option value="lightgreen">Light Green 🟢</option>
              <option value="lightcoral">Light Coral 🪸</option>
              <option value="violet">Violet 🟣</option>
            </select>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button
              onClick={handleReset}
              style={{
                padding: "12px 24px",
                backgroundColor: "#475569",
                color: "#ffffff",
                border: "none",
                borderRadius: "10px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#64748b";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#475569";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Reset Position
            </button>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            height: "400px",
            backgroundColor: "#0f172a",
            borderRadius: "16px",
            border: "2px solid #334155",
            margin: "30px auto",
            overflow: "hidden",
            width: "100%",
            maxWidth: "600px",
          }}
        >
          <Background position={{ x: 150, y: 150 }} />
          <Box
            color={shape.color}
            position={shape.position}
            onMove={handleMove}
          >
            👆 Drag Me!
          </Box>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              backgroundColor: "#334155",
              padding: "20px",
              borderRadius: "12px",
              flex: 1,
              maxWidth: "300px",
            }}
          >
            <h3
              style={{
                color: "#cbd5e1",
                margin: "0 0 15px 0",
                fontSize: "18px",
                textAlign: "center",
              }}
            >
              Position Info
            </h3>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <span style={{ color: "#94a3b8" }}>X Position:</span>
              <span style={{ color: "#60a5fa", fontWeight: "600" }}>
                {shape.position.x}px
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <span style={{ color: "#94a3b8" }}>Y Position:</span>
              <span style={{ color: "#60a5fa", fontWeight: "600" }}>
                {shape.position.y}px
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: "#94a3b8" }}>Color:</span>
              <span
                style={{
                  color: shape.color,
                  fontWeight: "600",
                  textTransform: "capitalize",
                }}
              >
                {shape.color}
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#334155",
              padding: "20px",
              borderRadius: "12px",
              flex: 1,
              maxWidth: "300px",
            }}
          >
            <h3
              style={{
                color: "#cbd5e1",
                margin: "0 0 15px 0",
                fontSize: "18px",
                textAlign: "center",
              }}
            >
              Instructions
            </h3>
            <ul
              style={{
                color: "#94a3b8",
                margin: 0,
                paddingLeft: "20px",
                lineHeight: "1.6",
              }}
            >
              <li>Click and drag the box to move it</li>
              <li>Use the dropdown to change box color</li>
              <li>Click "Reset" to return box to center</li>
              <li>Coordinates update in real-time</li>
            </ul>
          </div>
        </div>
      </div>

      <footer
        style={{
          marginTop: "40px",
          color: "#64748b",
          fontSize: "14px",
          textAlign: "center",
        }}
      >
        <p>
          Drag & Drop Demo • Built with React & useImmer • Coordinates: (
          {shape.position.x}, {shape.position.y})
        </p>
      </footer>
    </div>
  );
}
