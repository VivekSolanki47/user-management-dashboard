function Button({ text, color = "#007bff", size = "medium", onClick }) {
  const sizes = {
    small: "8px 12px",
    medium: "10px 18px",
    large: "14px 24px"
  };

  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: color,
        padding: sizes[size],
        border: "none",
        color: "white",
        borderRadius: "6px",
        cursor: "pointer",
        margin: "5px"
      }}
    >
      {text}
    </button>
  );
}

export default Button;
