import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddDiary from "./pages/AddDiary";

function App() {
  const [entries, setEntries] = useState([]);

  // handleSave handles adding new or updating existing entries
  const handleSave = (entry, isUpdate = false) => {
    if (isUpdate) {
      // entry is the full array of updated entries
      setEntries(entry);
    } else {
      setEntries([...entries, entry]);
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/add"
          element={<AddDiary onSave={handleSave} entries={entries} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
