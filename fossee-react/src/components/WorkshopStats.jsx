import { useState } from "react";
import "./WorkshopStats.css";

const monthlyData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  data: [12, 18, 24, 31, 28, 22, 35, 42, 38, 29, 16, 9],
};

const typeData = [
  { name: "Python", count: 182, color: "#e94560" },
  { name: "Scilab", count: 134, color: "#185fa5" },
  { name: "OpenModelica", count: 87, color: "#3b6d11" },
  { name: "Spoken Tutorial", count: 64, color: "#854f0b" },
  { name: "eSim", count: 33, color: "#5f5e5a" },
];

const upcoming = [
  { id: 1, coordinator: "Priya Sharma", institute: "VIT Vellore", instructor: "Dr. S. Kumar", workshop: "Python", date: "18 Apr 2026", by: "Coordinator" },
  { id: 2, coordinator: "Rahul Verma", institute: "Anna University", instructor: "Prof. A. Gupta", workshop: "Scilab", date: "25 Apr 2026", by: "Instructor" },
  { id: 3, coordinator: "Anjali Patel", institute: "SVNIT Surat", instructor: "Dr. R. Iyer", workshop: "OpenModelica", date: "02 May 2026", by: "Coordinator" },
  { id: 4, coordinator: "Vikram Singh", institute: "MNIT Jaipur", instructor: "Dr. S. Kumar", workshop: "Python", date: "10 May 2026", by: "Coordinator" },
  { id: 5, coordinator: "Meera Nair", institute: "CUSAT Kochi", instructor: "Prof. A. Gupta", workshop: "Spoken Tutorial", date: "18 May 2026", by: "Instructor" },
];

const maxData = Math.max(...monthlyData.data);
const currentMonth = new Date().getMonth();

export default function WorkshopStats() {
  const [view, setView] = useState("monthly");

  return (
    <div className="ws-page">
      <div className="ws-header">
        <h1>Workshop Statistics</h1>
        <p>Insights and upcoming schedule</p>
        <div className="toggle-group">
          <button className={`toggle-btn ${view === "monthly" ? "active" : ""}`} onClick={() => setView("monthly")}>Monthly count</button>
          <button className={`toggle-btn ${view === "overall" ? "active" : ""}`} onClick={() => setView("overall")}>Overall count</button>
          <button className={`toggle-btn ${view === "upcoming" ? "active" : ""}`} onClick={() => setView("upcoming")}>Upcoming</button>
        </div>
      </div>

      <div className="ws-body">
        {view === "monthly" && (
          <div className="fade-in">
            <div className="chart-card">
              <div className="chart-title">Monthly workshops — 2026</div>
              <div className="bar-chart">
                {monthlyData.data.map((val, i) => (
                  <div className="bar-col" key={i}>
                    <div className="bar-value">{val}</div>
                    <div
                      className="bar"
                      style={{
                        height: `${Math.round((val / maxData) * 140)}px`,
                        background: i === currentMonth ? "#e94560" : "#185fa5cc",
                      }}
                    />
                    <div className={`bar-label ${i === currentMonth ? "current" : ""}`}>
                      {monthlyData.labels[i]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="month-grid">
              {monthlyData.labels.map((m, i) => (
                <div className={`month-card ${i === currentMonth ? "current" : ""}`} key={i}>
                  <div className="month-name">{m}</div>
                  <div className="month-val">{monthlyData.data[i]}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "overall" && (
          <div className="fade-in">
            <div className="type-list">
              {typeData.map((t, i) => (
                <div className="type-item" key={i}>
                  <div className="type-top">
                    <span className="type-name">{t.name}</span>
                    <span className="type-count">{t.count}</span>
                  </div>
                  <div className="prog-bar">
                    <div
                      className="prog-fill"
                      style={{
                        width: `${Math.round((t.count / typeData[0].count) * 100)}%`,
                        background: t.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "upcoming" && (
          <div className="fade-in">
            <div className="table-wrapper">
              <table className="ws-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Coordinator</th>
                    <th>Institute</th>
                    <th>Instructor</th>
                    <th>Workshop</th>
                    <th>Date</th>
                    <th>Requested by</th>
                  </tr>
                </thead>
                <tbody>
                  {upcoming.map((w, i) => (
                    <tr key={w.id}>
                      <td data-label="#" className="mono">{i + 1}</td>
                      <td data-label="Coordinator"><strong>{w.coordinator}</strong></td>
                      <td data-label="Institute" className="muted">{w.institute}</td>
                      <td data-label="Instructor">{w.instructor}</td>
                      <td data-label="Workshop">
                        <span className="badge" style={{ background: "#e6f1fb", color: "#0c447c" }}>{w.workshop}</span>
                      </td>
                      <td data-label="Date" className="mono">{w.date}</td>
                      <td data-label="Requested by">
                        <span className="badge" style={{
                          background: w.by === "Coordinator" ? "#fff3ee" : "#eaf3de",
                          color: w.by === "Coordinator" ? "#b03d10" : "#27500a",
                        }}>{w.by}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}