import { useState } from "react";

export default function ObjectValuesChangeInState() {
  const [person, setPerson] = useState({
    firstName: "Barbara",
    lastName: "Hepworth",
    email: "bhepworth@sculpture.com",
  });

  function handleFirstNameChange(e) {
    setPerson({
      ...person,
      firstName: e.target.value,
    });
  }

  function handleLastNameChange(e) {
    setPerson({
      ...person,
      lastName: e.target.value,
    });
  }

  function handleEmailChange(e) {
    setPerson({
      ...person,
      email: e.target.value,
    });
  }

  return (
    <div
      className="formData"
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "30px",
        background: "#1e1e1e",
        borderRadius: "12px",
        color: "#e0e0e0",
        boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
        border: "1px solid #333",
      }}
    >
      <h2
        style={{
          color: "#ffffff",
          textAlign: "center",
          marginBottom: "10px",
          fontSize: "22px",
        }}
      >
        Updating Object In State
      </h2>
      <h3
        style={{
          textAlign: "center",
          color: "#a0a0a0",
          marginBottom: "25px",
          fontSize: "18px",
          fontWeight: "300",
          letterSpacing: "1px",
        }}
      >
        Contact Form
      </h3>

      <label style={{ display: "block", marginBottom: "20px" }}>
        <span
          style={{
            display: "block",
            marginBottom: "6px",
            color: "#b0b0b0",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          First name:
        </span>
        <input
          value={person.firstName}
          onChange={handleFirstNameChange}
          style={{
            width: "100%",
            padding: "12px 15px",
            border: "1px solid #444",
            borderRadius: "6px",
            fontSize: "16px",
            transition: "all 0.3s",
            boxSizing: "border-box",
            backgroundColor: "#2a2a2a",
            color: "#ffffff",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#4dabf7")}
          onBlur={(e) => (e.target.style.borderColor = "#444")}
        />
      </label>

      <label style={{ display: "block", marginBottom: "20px" }}>
        <span
          style={{
            display: "block",
            marginBottom: "6px",
            color: "#b0b0b0",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Last name:
        </span>
        <input
          value={person.lastName}
          onChange={handleLastNameChange}
          style={{
            width: "100%",
            padding: "12px 15px",
            border: "1px solid #444",
            borderRadius: "6px",
            fontSize: "16px",
            transition: "all 0.3s",
            boxSizing: "border-box",
            backgroundColor: "#2a2a2a",
            color: "#ffffff",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#4dabf7")}
          onBlur={(e) => (e.target.style.borderColor = "#444")}
        />
      </label>

      <label style={{ display: "block", marginBottom: "25px" }}>
        <span
          style={{
            display: "block",
            marginBottom: "6px",
            color: "#b0b0b0",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Email:
        </span>
        <input
          value={person.email}
          onChange={handleEmailChange}
          style={{
            width: "100%",
            padding: "12px 15px",
            border: "1px solid #444",
            borderRadius: "6px",
            fontSize: "16px",
            transition: "all 0.3s",
            boxSizing: "border-box",
            backgroundColor: "#2a2a2a",
            color: "#ffffff",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#4dabf7")}
          onBlur={(e) => (e.target.style.borderColor = "#444")}
        />
      </label>

      <div
        style={{
          padding: "20px",
          backgroundColor: "#2a2a2a",
          borderRadius: "8px",
          marginTop: "20px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "16px",
            color: "#ffffff",
          }}
        >
          <strong>
            {person.firstName || "First"} {person.lastName || "Last"}
          </strong>
          <br />
          <span style={{ color: "#a0a0a0", fontSize: "14px" }}>
            {person.email || "email@example.com"}
          </span>
        </p>
      </div>
    </div>
  );
}
