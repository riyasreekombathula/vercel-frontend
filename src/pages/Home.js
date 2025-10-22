import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/shome.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="diary-book">
        <h1 className="diary-title">My Diary</h1>

        <button className="add-entry" onClick={() => navigate("/add")}>
          Open
        </button>
      </div>
    </div>
  );
};

export default Home;
