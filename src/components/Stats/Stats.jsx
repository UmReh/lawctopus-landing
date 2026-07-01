import "./Stats.css";

function Stats() {
  return (
    <section className="stats">
      <div className="container stats-container">

        <div className="stat-card">
          <h2>20K+</h2>
          <p>Learners</p>
        </div>

        <div className="stat-card">
          <h2>1000+</h2>
          <p>Reviews</p>
        </div>

        <div className="stat-card">
          <h2>93.2/100</h2>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          <h2>Lifetime</h2>
          <p>Access</p>
        </div>

      </div>
    </section>
  );
}

export default Stats;