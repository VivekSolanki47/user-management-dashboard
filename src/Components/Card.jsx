function Card({ title, children }) {
    return (
      <div
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          margin: "15px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}
      >
        <h3>{title}</h3>
        <div>{children}</div>
      </div>
    );
  }
  
  export default Card;
  