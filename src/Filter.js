import React from "react";

function Filter({ setTitleFilter, setRateFilter }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Filter by title..."
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating..."
        onChange={(e) => setRateFilter(Number(e.target.value))}
        style={{ marginLeft: "10px" }}
      />
    </div>
  );
}

export default Filter;
