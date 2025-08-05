import React from "react";

const TV_series_card = (props) => {
  const { image, year, title, rating } = props;
  return (
    <div
      className="TT_cont"
      style={{
        height: "19rem",
        width: "12rem",
        // border: "2px solid green",
        backgroundImage: `url(${image})`,
        display: "flex",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        objectFit: "cover",
        backgroundPosition: "center",
        justifyContent: "center",
        alignItems: "end",
        borderRadius: "1rem",
        marginTop: "1rem",
      }}
    >
      {/* Movies */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1".at,
          width: "100%",
          maxWidth: "90%",
        }}
      >
        {/* name */}

        <div>
          <p
            style={{
              fontSize: "1.7rem",
              fontWeight: "bold",
              color: "wheat",
            }}
          >
            {title}
          </p>
        </div>

        {/* Year.... */}
        <div
          style={{
            display: "flex",
            border: "2px solid gray",
            justifyContent: "space-between",
            marginTop: ".5rem",
            marginBottom: ".5rem",
          }}
        >
          {/* Year */}
          <div style={{ display: "flex" }}>
            <p>{year}</p>
            <p>
              <i class="fa-solid fa-star"></i> {rating}
            </p>
          </div>

          {/* Movie button< */}
          <div>movie</div>
        </div>
      </div>
    </div>
  );
};

export default TV_series_card;
