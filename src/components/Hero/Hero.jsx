import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="overview">
      <div className="container hero-container">

        <div className="hero-left">

          <p className="hero-tag">
            6-Month Expert-Level Course
          </p>

          <h1 className="hero-title">
            Master Contract Drafting &
            <br />
            Start Earning Through Freelancing
          </h1>

          <p className="hero-date">
            July 1 – December 31
          </p>

          <p className="hero-description">
            Learn to draft 24+ high-demand agreements through
            54 live sessions led by industry experts and build
            your freelancing career with practical guidance.
          </p>

        </div>

        <div className="hero-right">

          <div className="hero-card">

            <div className="hero-stat">
              <h2>54</h2>
              <p>Live Sessions</p>
            </div>

            <div className="hero-stat">
              <h2>24+</h2>
              <p>Agreements</p>
            </div>

            <div className="hero-stat">
              <h2>20K+</h2>
              <p>Learners</p>
            </div>

            <div className="hero-stat">
              <h2>93.2</h2>
              <p>Average Rating</p>
            </div>

          </div>

           <div className="hero-buttons">
                 <button className="primary-btn">
                   Enroll Now
                 </button>
                 <button className="secondary-btn">
                   Download Brochure
                 </button>
            </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;