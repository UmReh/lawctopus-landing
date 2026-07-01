import "./Benefits.css";

function Benefits() {
  return (
    <section className="benefits">

      <div className="container">

        <h2 className="section-title">
          Why Join This Course?
        </h2>

        <p className="section-subtitle">
          Gain practical contract drafting skills,
          freelancing opportunities, and personalised
          mentorship from industry experts.
        </p>

        <div className="benefits-grid">

          <div className="benefit-card">
            <h3>24+ Agreements</h3>

            <p>
              Draft and understand over 24 high-demand
              commercial agreements and contracts.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Freelancing Training</h3>

            <p>
              Learn how to earn through platforms like
              Upwork and LinkedIn as a contract drafting
              freelancer.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Personalised Feedback</h3>

            <p>
              Receive detailed evaluation and guidance
              on your assignments from experienced
              faculty members.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Lifetime Access</h3>

            <p>
              Access recordings, materials, and future
              references anytime after completing the
              course.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Benefits;