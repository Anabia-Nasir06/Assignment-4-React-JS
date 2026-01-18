import React from "react";
import userImg from "./assets/user.png";

function Card() {
  return (
    <div className="card">
      <img
        src={userImg}
        alt="Profile"
        className="profile-img"
      />

      <h3>Anabia Nasir</h3>
      <p>I am a web development student learning React.</p>

      <button>Follow</button>
    </div>
  );
}

export default Card;
