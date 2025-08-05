import React from "react";
import "./Movies_sec.css";
// Arrays
import Top_trending from "../Arrays/Top_trending_arr";
import Top_Rating from "../Arrays/Top_rating_arr";
import popular from "../Arrays/Popular_arr";
import movies from "../Arrays/Movies_arr";
import tvSeries from "../Arrays/Tv_series_arr";

// Components
import TT_card from "./TT_card";
import TR_card from "./TR_card";
import Popular_card from "./Popular_card";
import Movies from "./Movies";
import TV_series_card from "./TV_series_card";

const Movies_sec = () => {
  // Top trend mapped
  const Top_trending_mapped = Top_trending.map((ele, idx) => {
    return (
      <TT_card
        image={ele.image}
        title={ele.title}
        year={ele.year}
        rating={ele.rating}
      />
    );
  });

  // Top rating mapped

  const Top_rating_mapped = Top_Rating.map((ele, idx) => {
    return (
      <TR_card
        key={idx}
        image={ele.image}
        title={ele.title}
        year={ele.year}
        rating={ele.rating}
      />
    );
  });

  // Popular mapped

  const popular_mapped = popular.map((ele, idx) => {
    return (
      <Popular_card
        key={idx}
        image={ele.image}
        title={ele.title}
        year={ele.year}
        rating={ele.rating}
      />
    );
  });

  // Movies mapped

  const movies_mapped = movies.map((ele, idx) => {
    return (
      <Movies
        key={idx}
        image={ele.image}
        title={ele.title}
        year={ele.year}
        rating={ele.rating}
      />
    );
  });

  // Tv series Mapped

  const TV_series_mapped = tvSeries.map((ele, idx) => {
    return (
      <TV_series_card
        key={idx}
        image={ele.image}
        title={ele.title}
        year={ele.year}
        rating={ele.rating}
      />
    );
  });

  return (
    <div className="movies_cont">
      {/* child */}
      <div className="movies_child">
        {/* Top trending */}
        <div>
          <div className="">
            <h1>Top trending</h1>
            <div
              style={{
                backgroundColor: "gray",
                width: "6rem",
                marginTop: ".2rem",
                height: "1px",
              }}
            ></div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "10px",

              flexWrap: "wrap",
            }}
          >
            {Top_trending_mapped}
          </div>
        </div>

        {/* TR card */}

        <div style={{ marginTop: "2rem" }}>
          {/* Text */}
          <div style={{ display: "flex", alignItems: "center ", gap: "10px" }}>
            <div>
              <h1>Top Rating</h1>
              {/* line */}

              <div
                style={{
                  backgroundColor: "gray",
                  width: "6rem",
                  marginTop: ".2rem",
                  height: "1px",
                }}
              ></div>
            </div>

            {/* Boxes */}
            <div style={{ display: "flex", gap: "10px" }}>
              {/* Movies */}

              <div
                style={{
                  display: "flex",
                  backgroundColor: "#5fbdff",
                  width: "fit-content",
                  paddingLeft: "1rem",
                  paddingRight: "1rem",
                  paddingTop: ".5rem",
                  paddingBottom: ".5rem",
                  gap: "5px",
                  borderRadius: ".5rem",
                }}
              >
                <img
                  src="/Movies_images/6526b11a-3a80-43b2-8ae8-75e4feae023f.svg"
                  alt=""
                  style={{ filter: "brightness(0) invert(1)" }}
                />
                <p>Movies</p>
              </div>

              {/* Tv series */}
              <div
                style={{
                  display: "flex",
                  backgroundColor: "#212529",
                  width: "fit-content",
                  paddingLeft: "1rem",
                  paddingRight: "1rem",
                  paddingTop: ".5rem",
                  paddingBottom: ".5rem",
                  gap: "5px",
                  borderRadius: ".5rem",
                }}
              >
                <img
                  src="/Movies_images/f4af2545-a860-4354-80e2-c569625c3f46.svg"
                  alt=""
                  style={{ filter: "brightness(0) invert(1)" }}
                />
                <p>Tv Series</p>
              </div>
            </div>
          </div>

          {/* Card component */}
          <div style={{ display: "flex", gap: "10px" }}>
            {Top_rating_mapped}
          </div>
        </div>

        {/* Popular */}

        <div style={{ marginTop: "2rem" }}>
          {/* Text */}
          <div style={{ display: "flex", alignItems: "center ", gap: "10px" }}>
            <div>
              <h1>Popular</h1>
              {/* line */}

              <div
                style={{
                  backgroundColor: "gray",
                  width: "6rem",
                  marginTop: ".2rem",
                  height: "1px",
                }}
              ></div>
            </div>

            {/* Boxes */}
            <div style={{ display: "flex", gap: "10px" }}>
              {/* Movies */}

              <div
                style={{
                  display: "flex",
                  backgroundColor: "#5fbdff",
                  width: "fit-content",
                  paddingLeft: "1rem",
                  paddingRight: "1rem",
                  paddingTop: ".5rem",
                  paddingBottom: ".5rem",
                  gap: "5px",
                  borderRadius: ".5rem",
                }}
              >
                <img
                  src="/Movies_images/6526b11a-3a80-43b2-8ae8-75e4feae023f.svg"
                  alt=""
                  style={{ filter: "brightness(0) invert(1)" }}
                />
                <p>Movies</p>
              </div>

              {/* Tv series */}
              <div
                style={{
                  display: "flex",
                  backgroundColor: "#212529",
                  width: "fit-content",
                  paddingLeft: "1rem",
                  paddingRight: "1rem",
                  paddingTop: ".5rem",
                  paddingBottom: ".5rem",
                  gap: "5px",
                  borderRadius: ".5rem",
                }}
              >
                <img
                  src="/Movies_images/f4af2545-a860-4354-80e2-c569625c3f46.svg"
                  alt=""
                  style={{ filter: "brightness(0) invert(1)" }}
                />
                <p>Tv Series</p>
              </div>
            </div>
          </div>

          {/* Card component */}
          <div style={{ display: "flex", gap: "10px" }}>{popular_mapped}</div>
        </div>

        {/* Movies */}
        <div style={{ marginTop: "2rem" }}>
          {/* Text */}
          <div style={{ display: "flex", alignItems: "center ", gap: "10px" }}>
            <div>
              <h1>Movies</h1>
              {/* line */}

              <div
                style={{
                  backgroundColor: "gray",
                  width: "6rem",
                  marginTop: ".2rem",
                  height: "1px",
                }}
              ></div>
            </div>
          </div>

          {/* Card component */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {movies_mapped}
          </div>
        </div>

        {/* Tv Series */}

        <div style={{ marginTop: "2rem" }}>
          {/* Text */}
          <div style={{ display: "flex", alignItems: "center ", gap: "10px" }}>
            <div>
              <h1>Tv Series</h1>
              {/* line */}

              <div
                style={{
                  backgroundColor: "gray",
                  width: "6rem",
                  marginTop: ".2rem",
                  height: "1px",
                }}
              ></div>
            </div>
          </div>

          {/* Card component */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {TV_series_mapped}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movies_sec;
