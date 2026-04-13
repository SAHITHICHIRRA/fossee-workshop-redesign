import { useState } from "react";
import "./Statistics.css";

const mockData = [
  { id: 1, coordinator: "Priya Sharma", institute: "IIT Bombay", instructor: "Dr. S. Kumar", workshop: "Python", date: "01 Jan 2026" },
  { id: 2, coordinator: "Rahul Verma", institute: "NIT Trichy", instructor: "Prof. A. Gupta", workshop: "Scilab", date: "05 Jan 2026" },
  { id: 3, coordinator: "Anjali Patel", institute: "BITS Pilani", instructor: "Dr. R. Iyer", workshop: "OpenModelica", date: "12 Jan 2026" },
  { id: 4, coordinator: "Vikram Singh", institute: "IISc Bangalore", instructor: "Prof. M. Reddy", workshop: "Spoken Tutorial", date: "18 Jan 2026" },
  { id: 5, coordinator: "Meera Nair", institute: "VIT Vellore", instructor: "Dr. S. Kumar", workshop: "Python", date: "22 Jan 2026" },
  { id: 6, coordinator: "Arjun Khanna", institute: "Anna University", instructor: "Prof. A. Gupta", workshop: "Scilab", date: "28 Jan 2026" },
];

const badgeColors = {
  Python: "#fff3ee",
  Scilab: "#e6f1fb",
  OpenModelica: "#eaf3de",
  "Spoken Tutorial": "#faeeda",
};

const badgeText = {
  Python: "#b03d10",
  Scilab: "#0c447c",
  OpenModelica: "#27500a",
  "Spoken Tutorial": "#633806",
};

export default function Statistics() {
  const [search, setSearch] = useState("");

  const filtered = mockData.filter(
    (w) =>
      w.coordinator.toLowerCase().includes(search.toLowerCase()) ||
      w.workshop.toLowerCase().includes(search.toLowerCase()) ||
      w.institute.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="stats-page">
      <div className="stats-header">
        <div>
          <h1>Workshop Statistics</h1>
          <p>Completed workshops across India</p>
        </div>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <span className="summary-label">Total Workshops</span>
          <span className="summary-value" style={{ color: "#e94560" }}>500</span>
          <span className="summary-sub">All time</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">States Reached</span>
          <span className="summary-value" style={{ color: "#185fa5" }}>28</span>
          <span className="summary-sub">Across India</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Instructors</span>
          <span className="summary-value" style={{ color: "#3b6d11" }}>42</span>
          <span className="summary-sub">Active faculty</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">This Year</span>
          <span className="summary-value">148</span>
          <span className="summary-sub">2026</span>
        </div>
      </div>

      <div className="stats-body">
        <input
          className="search-input"
          type="text"
          placeholder="Search by coordinator, institute or workshop..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-wrapper">
          <table className="stats-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Coordinator</th>
                <th>Institute</th>
                <th>Instructor</th>
                <th>Workshop</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "24px", color: "#888" }}>
                    No results found.
                  </td>
                </tr>
              ) : (
                filtered.map((w, i) => (
                  <tr key={w.id}>
                    <td>{i + 1}</td>
                    <td><strong>{w.coordinator}</strong></td>
                    <td style={{ color: "#555" }}>{w.institute}</td>
                    <td>{w.instructor}</td>
                    <td>
                      <span className="badge" style={{
                        background: badgeColors[w.workshop] || "#f1efe8",
                        color: badgeText[w.workshop] || "#444",
                      }}>
                        {w.workshop}
                      </span>
                    </td>
                    <td style={{ fontFamily: "monospace", color: "#555" }}>{w.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}