import React, { useState } from "react";
import "../css/shome.css";
import { useNavigate } from "react-router-dom";

const Diary = () => {
  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [mood, setMood] = useState("");
  const [entries, setEntries] = useState([]);
  const [selectedEmoji, setSelectedEmoji] = useState("");

  const moodQuotes = {
    "😀": "Happiness is a journey, not a destination.",
    "😢": "Tears are words the heart can't express.",
    "😡": "Anger is one letter short of danger."
  };

  const handleSave = () => {
    if (!mood) {
      alert("Please select a mood emoji before saving!");
      return;
    }
    alert(moodQuotes[mood]);
    const now = new Date();
    const newEntry = {
      content,
      mood,
      id: Date.now(),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      day: now.toLocaleDateString("en-US", { weekday: "long" })
    };
    setEntries([...entries, newEntry]);
    setContent("");
    setMood("");
    setSelectedEmoji("");
  };

  return (
    <div className="diary-page">
      <div className="diary-container">
        <div className="todays-tale">Today's Tale</div>
        <div className="entry-info">
          {new Date().toLocaleDateString()} | {new Date().toLocaleTimeString()} |{" "}
          {new Date().toLocaleDateString("en-US", { weekday: "long" })}
        </div>

        <div className="mood-emojis">
          {["😀", "😢", "😡"].map((e) => (
            <span
              key={e}
              onClick={() => {
                setMood(e);
                setSelectedEmoji(e);
              }}
            >
              {e}
            </span>
          ))}
        </div>

        {selectedEmoji && <div className="selected-mood">{selectedEmoji}</div>}

        <textarea
          className="diary-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your diary here..."
        />

        <button className="back-btn" onClick={() => navigate("/")}>
          Back
        </button>
        <button className="save-btn" onClick={handleSave}>
          Save
        </button>

        <div className="entries-list">
          {entries.map((entry) => (
            <div className="entry-item" key={entry.id}>
              <span>{entry.mood}</span>
              <span>{entry.content}</span>
              <span>
                {entry.date} {entry.day} {entry.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Diary;
