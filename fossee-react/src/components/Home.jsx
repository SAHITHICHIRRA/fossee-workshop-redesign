import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Free and Open Source Software for Education</h1>
        <p>
          FOSSEE promotes the use of open source software in education across
          India. Book workshops on Python, Scilab, OpenModelica and more.
        </p>
        <div className="hero-buttons">
          <a href="/propose" className="btn-primary">Propose a Workshop</a>
          <a href="/statistics" className="btn-secondary">View Statistics</a>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🎓</div>
          <h3>Expert Instructors</h3>
          <p>Learn from experienced faculty from IITs and NITs across India.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🗓️</div>
          <h3>Flexible Scheduling</h3>
          <p>Propose workshops at dates convenient for your institute.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💻</div>
          <h3>Open Source Tools</h3>
          <p>Hands-on training on Python, Scilab, OpenModelica and more.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Track Progress</h3>
          <p>View workshop statistics and coordinator performance.</p>
        </div>
      </div>
    </div>
  );
}