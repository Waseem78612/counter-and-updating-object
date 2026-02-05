import { useImmer } from "use-immer";

export default function NestedObjectChangeInState() {
  const [person, updatePerson] = useImmer({
    name: "Niki de Saint Phalle",
    artwork: {
      title: "Blue Nana",
      city: "Hamburg",
      image: "https://i.imgur.com/Sd1AgUOm.jpg",
    },
  });

  function handleNameChange(e) {
    updatePerson((draft) => {
      draft.name = e.target.value;
    });
  }

  function handleTitleChange(e) {
    updatePerson((draft) => {
      draft.artwork.title = e.target.value;
    });
  }

  function handleCityChange(e) {
    updatePerson((draft) => {
      draft.artwork.city = e.target.value;
    });
  }

  function handleImageChange(e) {
    updatePerson((draft) => {
      draft.artwork.image = e.target.value;
    });
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "40px",
        backgroundColor: "#1a1a1a",
        borderRadius: "16px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: "#e5e5e5",
        border: "1px solid #333",
      }}
    >
      <h2
        style={{
          color: "#ffffff",
          marginBottom: "30px",
          fontSize: "26px",
          fontWeight: "600",
          textAlign: "center",
          borderBottom: "2px solid #2d2d2d",
          paddingBottom: "15px",
        }}
      >
        Update Nested Object In State
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "25px",
          marginBottom: "35px",
        }}
      >
        <div>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#b0b0b0",
                fontSize: "14px",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Artist Name
            </label>
            <input
              value={person.name}
              onChange={handleNameChange}
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "2px solid #404040",
                borderRadius: "10px",
                fontSize: "16px",
                color: "#ffffff",
                backgroundColor: "#2a2a2a",
                transition: "all 0.3s ease",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#3b82f6";
                e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#404040";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#b0b0b0",
                fontSize: "14px",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Artwork Title
            </label>
            <input
              value={person.artwork.title}
              onChange={handleTitleChange}
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "2px solid #404040",
                borderRadius: "10px",
                fontSize: "16px",
                color: "#ffffff",
                backgroundColor: "#2a2a2a",
                transition: "all 0.3s ease",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#3b82f6";
                e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#404040";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>
        </div>

        <div>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#b0b0b0",
                fontSize: "14px",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              City
            </label>
            <input
              value={person.artwork.city}
              onChange={handleCityChange}
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "2px solid #404040",
                borderRadius: "10px",
                fontSize: "16px",
                color: "#ffffff",
                backgroundColor: "#2a2a2a",
                transition: "all 0.3s ease",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#3b82f6";
                e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#404040";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#b0b0b0",
                fontSize: "14px",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Image URL
            </label>
            <input
              value={person.artwork.image}
              onChange={handleImageChange}
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "2px solid #404040",
                borderRadius: "10px",
                fontSize: "16px",
                color: "#ffffff",
                backgroundColor: "#2a2a2a",
                transition: "all 0.3s ease",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#3b82f6";
                e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#404040";
                e.target.style.boxShadow = "none";
              }}
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#2a2a2a",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "18px",
            color: "#e5e5e5",
            lineHeight: "1.6",
          }}
        >
          <span
            style={{
              fontSize: "22px",
              fontWeight: "600",
              color: "#ffffff",
              display: "block",
              marginBottom: "8px",
            }}
          >
            <i>{person.artwork.title || "Artwork Title"}</i>
          </span>
          <span style={{ color: "#b0b0b0" }}>
            Created by{" "}
            <strong style={{ color: "#ffffff" }}>
              {person.name || "Artist Name"}
            </strong>
            <br />
            Located in{" "}
            <span style={{ color: "#60a5fa", fontWeight: "500" }}>
              {person.artwork.city || "City"}
            </span>
          </span>
        </p>
      </div>

      <div
        style={{
          textAlign: "center",
          padding: "25px",
          backgroundColor: "#2a2a2a",
          borderRadius: "12px",
          border: "2px dashed #404040",
        }}
      >
        <img
          src={person.artwork.image}
          alt={person.artwork.title || "Artwork preview"}
          style={{
            maxWidth: "100%",
            maxHeight: "300px",
            borderRadius: "8px",
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
            border: "1px solid #404040",
            backgroundColor: "#1a1a1a",
            padding: person.artwork.image ? "0" : "50px",
            objectFit: "cover",
          }}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.innerHTML = `
          <div style="color: #888; padding: 60px 20px; font-size: 16px;">
            <div style="font-size: 48px; margin-bottom: 10px; opacity: 0.5;">🖼️</div>
            Image preview will appear here<br/>
            <small style="color: #666;">Enter a valid image URL above</small>
          </div>
        `;
          }}
        />
        {!person.artwork.image && (
          <div
            style={{ color: "#888", padding: "40px 20px", fontSize: "16px" }}
          >
            <div
              style={{ fontSize: "48px", marginBottom: "10px", opacity: "0.5" }}
            >
              🖼️
            </div>
            Image preview will appear here
            <br />
            <small style={{ color: "#666" }}>
              Enter a valid image URL above
            </small>
          </div>
        )}
      </div>
    </div>
  );
}
