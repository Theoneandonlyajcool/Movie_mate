import React from "react";

const Button = (props) => {
  const { text, color, bg, filter, path } = props;
  return (
    <div>
      <button
        style={{
          backgroundColor: "transparent",
          color: color,
          borderRadius: "2rem",
          border: `2px solid ${color}`,
          padding: ".5rem 3rem",
          fontSize: "1.3rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          cursor: "pointer",
        }}
      >
        <img
          src={path}
          alt=""
          style={{
            filter: filter,
            width: "2rem",
            height: "2rem",
          }}
        />
        {text}
      </button>
    </div>
  );
};

export default Button;
