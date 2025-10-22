import React from "react";
import "../css/shome.css";

const DiaryCard = ({ entry, onDelete }) => {
  return (
    <div className="diary-entry">
      <p className="entry-text">{entry.text}</p>
      <span className="entry-date">{new Date(entry.date).toLocaleDateString()}</span>
      <button className="delete-entry" onClick={() => onDelete(entry._id)}>
        Delete
      </button>
    </div>
  );
};

export default DiaryCard;
