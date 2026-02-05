import { useImmer } from "use-immer"; // Need to install this package

export default function UseImmerToReduceRepetativeCopyingCode() {
  const [player, updatePlayer] = useImmer({
    firstName: "Ranjani",
    lastName: "Shettar",
    score: 10,
  });

  function handlePlusClick() {
    updatePlayer((draft) => {
      draft.score++;
    });
  }

  function handleFirstNameChange(e) {
    updatePlayer((draft) => {
      draft.firstName = e.target.value;
    });
  }

  function handleLastNameChange(e) {
    updatePlayer((draft) => {
      draft.lastName = e.target.value;
    });
  }

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "30px auto",
        padding: "25px",
        backgroundColor: "#1a1a1a",
        borderRadius: "12px",
        color: "#e0e0e0",
        boxShadow: "0 8px 25px rgba(0, 0, 0, 0.3)",
        border: "1px solid #333",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <h2>
        Use Immer To Reduce Repetating Copying Code ( e.g nested object in state
        )
      </h2>
      <h3
        style={{
          color: "#ffffff",
          marginTop: "0",
          marginBottom: "25px",
          textAlign: "center",
          fontSize: "22px",
          fontWeight: "600",
          paddingBottom: "15px",
          borderBottom: "2px solid #2a2a2a",
        }}
      >
        Player Scoreboard
      </h3>

      <div
        style={{
          backgroundColor: "#2a2a2a",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "25px",
          border: "1px solid #3a3a3a",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "15px",
          }}
        >
          <span
            style={{
              fontSize: "16px",
              color: "#b0b0b0",
              fontWeight: "500",
            }}
          >
            Current Score
          </span>
          <span
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#3b82f6",
              textShadow: "0 0 10px rgba(59, 130, 246, 0.3)",
            }}
          >
            {player.score}
          </span>
        </div>

        <button
          onClick={handlePlusClick}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#2563eb";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "#3b82f6";
            e.target.style.transform = "translateY(0)";
          }}
        >
          +1 Increase Score
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            color: "#b0b0b0",
            fontSize: "14px",
            fontWeight: "500",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          First Name
        </label>
        <input
          value={player.firstName}
          onChange={handleFirstNameChange}
          style={{
            width: "100%",
            padding: "12px 15px",
            border: "2px solid #444",
            borderRadius: "8px",
            fontSize: "16px",
            backgroundColor: "#2a2a2a",
            color: "#ffffff",
            transition: "all 0.3s ease",
            outline: "none",
            boxSizing: "border-box",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#3b82f6";
            e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#444";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            color: "#b0b0b0",
            fontSize: "14px",
            fontWeight: "500",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Last Name
        </label>
        <input
          value={player.lastName}
          onChange={handleLastNameChange}
          style={{
            width: "100%",
            padding: "12px 15px",
            border: "2px solid #444",
            borderRadius: "8px",
            fontSize: "16px",
            backgroundColor: "#2a2a2a",
            color: "#ffffff",
            transition: "all 0.3s ease",
            outline: "none",
            boxSizing: "border-box",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#3b82f6";
            e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#444";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      <div
        style={{
          padding: "15px",
          backgroundColor: "#2a2a2a",
          borderRadius: "8px",
          border: "1px solid #3a3a3a",
          marginTop: "20px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: "0",
            color: "#a0a0a0",
            fontSize: "14px",
          }}
        >
          Player Profile
        </p>
        <p
          style={{
            margin: "8px 0 0 0",
            color: "#ffffff",
            fontSize: "18px",
            fontWeight: "600",
          }}
        >
          {player.firstName} {player.lastName}
        </p>
      </div>
    </div>
  );
}
