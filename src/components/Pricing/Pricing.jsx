import "./Pricing.css";

function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">

        <div className="pricing-card">

          <h2>Join the Expert-Level Course</h2>

          <p className="pricing-subtitle">
            Everything you need to become proficient in
            contract drafting and freelancing.
          </p>

          <div className="price">
            ₹24,999
          </div>

          <p className="price-note">
            One-time payment
          </p>

          <ul className="pricing-features">
            <li>✔ 54 LIVE Sessions</li>
            <li>✔ Draft 24+ Agreements</li>
            <li>✔ Freelancing Training</li>
            <li>✔ Personalised Feedback</li>
            <li>✔ Lifetime Access</li>
          </ul>

          <button className="pricing-btn">
            Enroll Now
          </button>

        </div>

      </div>
    </section>
  );
}

export default Pricing;