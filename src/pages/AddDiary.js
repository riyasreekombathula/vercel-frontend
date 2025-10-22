import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/shome.css";

const AddDiary = ({ onSave, entries }) => {
  const navigate = useNavigate();
  const [mood, setMood] = useState("");
  const [content, setContent] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const moods = ["😊", "😢", "😡"];

  const handleSave = () => {
    if (!mood) return alert("Please select a mood!");
    if (!content) return alert("Please write something!");

    let quote = "";
    if (mood === "😊") quote = "Happiness is homemade!";
    else if (mood === "😢") quote = "Tears are words the heart can't express.";
    else if (mood === "😡") quote = "Anger is temporary madness.";

    alert(quote);

    const date = new Date().toLocaleString();

    if (editingIndex !== null) {
      const updatedEntries = [...entries];
      updatedEntries[editingIndex] = { mood, content, date };
      onSave(updatedEntries, true); // update
      setEditingIndex(null);
    } else {
      onSave({ mood, content, date });
    }

    setContent("");
    setMood("");
  };

  const handleEdit = (index) => {
    const entry = entries[index];
    setMood(entry.mood);
    setContent(entry.content);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      const updated = entries.filter((_, i) => i !== index);
      onSave(updated, true);
    }
  };

  return (
    <div className="home-container">
      <div className="diary-book">
        <h2 className="quote-title">Today's Tale</h2>

        <div className="date-mood-row">
          <span className="entry-date">{new Date().toLocaleDateString()}</span>
          <span className="entry-day">{new Date().toLocaleTimeString()}</span>
          <div className="mood-row">
            {moods.map((e) => (
              <button key={e} className="mood-btn" onClick={() => setMood(e)}>
                {e}
              </button>
            ))}
          </div>
        </div>

        <div className="content-section">
          {mood && <span className="mood-emoji">{mood}</span>}
          <textarea
            className="diary-content"
            placeholder="Write your diary..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="action-row">
          <button className="back-btn" onClick={() => navigate("/")}>
            Back
          </button>
          <button className="save-btn" onClick={handleSave}>
            {editingIndex !== null ? "Update" : "Save"}
          </button>
        </div>

        {/* Saved Entries below Save button */}
        {entries.length > 0 && (
          <div className="entries-section">
            <h3>Saved Entries</h3>
            {entries.map((entry, index) => (
              <div key={index} className="entry-item">
                <span className="entry-mood">{entry.mood}</span>
                <span className="entry-date">{entry.date}</span>
                <p className="entry-content">{entry.content}</p>
                <div className="entry-actions">
                  <button className="edit-entry" onClick={() => handleEdit(index)}>
                    Edit
                  </button>
                  <button className="delete-entry" onClick={() => handleDelete(index)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddDiary;
