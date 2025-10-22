import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/shome.css";

const EditDiary = ({ entry }) => {
  const [content, setContent] = useState(entry.content || "");
  const [mood, setMood] = useState(entry.mood || "");
  const navigate = useNavigate();

  const handleSave = () => {
    alert(`Updated entry with mood: ${mood}`);
    // Update in backend or localStorage
    navigate("/");
  };

  const handleDelete = () => {
    alert("Entry deleted");
    // Delete from backend/localStorage
    navigate("/");
  };

  return (
    <div className="home-container">
      <div className="diary-book">
        <h2 className="diary-title">Edit Entry</h2>

        <div className="diary-meta">{new Date().toLocaleDateString()}</div>

        <div className="moods">
          <span onClick={() => setMood("Happy")}>😊</span>
          <span onClick={() => setMood("Sad")}>😢</span>
          <span onClick={() => setMood("Angry")}>😡</span>
        </div>

        {mood && <div className="emoji-in-content">{mood === "Happy" ? "😊" : mood === "Sad" ? "😢" : "😡"}</div>}

        <textarea
          className="diary-textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="save-btn" onClick={handleSave}>Save</button>
        <button className="delete-btn" onClick={handleDelete}>Delete</button>
        <button className="back-btn" onClick={() => navigate("/")}>Back</button>
      </div>
    </div>
  );
};

export default EditDiary;
