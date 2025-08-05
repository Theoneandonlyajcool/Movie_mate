import React from "react";
import "./Main.css";
import Button from "./Button";

const Main = () => {
  return (
    // cont
    <div className="main_cont">
      {/* Child */}
      <div className="child">
        {/* header */}

        <div className="header">
          {/* name and links */}
          <div className="header_links">
            <div>
              <h1 className="name">MovieMate2.0</h1>
            </div>

            <ul>
              <li className="home">Home</li>
              <li>About </li>
              <li>Tv series</li>
            </ul>
          </div>

          {/* Search bar */}
          <div className="Search_bar">
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>
        </div>

        {/* Body */}
        <div className="body_cont">
          {/* Movie title, links and type */}

          <div className="title_rating">
            {/* Name */}

            <div className="title">Ne Zha 2</div>
            <div className="rating">
              {/* Movie box logo */}
              <div className="logo">
                <img src="/63921da6-17c7-422e-9464-2f434456fc0b.svg" alt="" />
              </div>
              {/* Rating */}
              <div className="rate">
                <i class="fa-solid fa-star"></i>
                <p>8.0</p>
              </div>

              <div className="main_links">
                <ul>
                  <li>Action</li>
                  <li>Adventure</li>
                  <li>Animation</li>
                  <li>Fantasy</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="main_movie_bio">
            <p>
              A rebelious young boy, Ne zha is feared by the gods and born to
              mortal parents with wild, uncontrolled powers. <br /> Now he's
              faced with an ancient force intent destroying humanity,he must
              grow up to become the hero the world needs
            </p>
          </div>

          {/* Reusable button component */}
          <div style={{ display: "flex", gap: "10px" }}>
            <Button
              text={"Watch now"}
              color={"aqua"}
              path={"/Movies_images/8ab5ac5b-17e1-49a6-8c8b-be26d310a1c4.svg"}
              filter={
                "brightness(0) saturate(100%) invert(88%) sepia(11%) saturate(7478%) hue-rotate(135deg) brightness(102%) contrast(101%)"
              }
            />
            <Button
              text={"Trailer"}
              color={"white"}
              path={"/Movies_images/f4af2545-a860-4354-80e2-c569625c3f46.svg"}
              filter={"brightness(0) invert(1)"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
