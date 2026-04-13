import { useState } from "react";
import "./ProfileStats.css";

const instructors = [
  { name: "Dr. S. Kumar", institute: "IIT Bombay", phone: "9821XXXXXX", count: 42 },
  { name: "Prof. A. Gupta", institute: "IISc Bangalore", phone: "9810XXXXXX", count: 38 },
  { name: "Dr. R. Iyer", institute: "NIT Trichy", phone: "9876XXXXXX", count: 31 },
  { name: "Prof. M. Reddy", institute: "BITS Pilani", phone: "9845XXXXXX", count: 27 },
  { name: "Dr. N. Singh", institute: "IIIT Hyderabad", phone: "9900XXXXXX", count: 22 },
];

const coordinators = [
  { name: "Priya Sharma", institute: "VIT Vellore", phone: "9988XXXXXX", joined: "Jan 2023", count: 18 },
  { name: "Rahul Verma", institute: "Anna University", phone: "9977XXXXXX", joined: "Mar 2023", count: 15 },
  { name: "Anjali Patel", institute: "SVNIT Surat", phone: "9966XXXXXX", joined: "Jun 2023", count: 12 },
  { name: "Vikram Singh", institute: "MNIT Jaipur", phone: "9955XXXXXX", joined: "Aug 2023", count: 11 },
  { name: "Meera Nair", institute: "CUSAT Kochi", phone: "9944XXXXXX", joined: "Oct 2023", count: 9 },
];

function Avatar({ name, bg, color }) {
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="avatar" style={{ background: bg, color }}>
      {initials}
    </div>
  );
}

export default function ProfileStats() {
  const [tab, setTab] = useState("instructor");
  const maxCount = tab === "instructor" ? instructors[0].count : coordinators[0].count;
  const data = tab === "instructor" ? instructors : coordinators;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>Profile Statistics</h1>
        <p>Instructor and coordinator activity overview</p>
        <div className="toggle-group">
          <button
            className={`toggle-btn ${tab === "instructor" ? "active" : ""}`}
            onClick={() => setTab("instructor")}
          >
            Instructors
          </button>
          <button
            className={`toggle-btn ${tab === "coordinator" ? "active" : ""}`}
            onClick={() => setTab("coordinator")}
          >
            Coordinators
          </button>
        </div>
      </div>

      <div className="profile-body">
        <div className="table-wrapper">
          <table className="profile-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Institute</th>
                <th>Phone</th>
                {tab === "coordinator" && <th>Joined</th>}
                <th>Workshops</th>
                <th>Activity</th>
              </tr>
            </thead>
            <tbody>
              {data.map((person, i) => (
                <tr key={i}>
                  <td data-label="#">
                    {i === 0
                      ? <span className="badge-top">1st</span>
                      : <span className="row-num">{i + 1}</span>
                    }
                  </td>
                  <td data-label="Name">
                    <div className="name-cell">
                      <Avatar
                        name={person.name}
                        bg={tab === "instructor" ? "#fff3ee" : "#e6f1fb"}
                        color={tab === "instructor" ? "#b03d10" : "#0c447c"}
                      />
                      <span>{person.name}</span>
                    </div>
                  </td>
                  <td data-label="Institute" className="muted">{person.institute}</td>
                  <td data-label="Phone" className="mono">{person.phone}</td>
                  {tab === "coordinator" && (
                    <td data-label="Joined" className="muted">{person.joined}</td>
                  )}
                  <td data-label="Workshops">
                    <strong>{person.count}</strong>
                  </td>
                  <td data-label="Activity">
                    <div className="activity-bar">
                      <div
                        className="activity-fill"
                        style={{ width: `${Math.round((person.count / maxCount) * 100)}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}