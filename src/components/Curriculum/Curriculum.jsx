import "./Curriculum.css";

function Curriculum() {
  const modules = [
    {
      month: "Month 1",
      title: "Contract Fundamentals",
      topics: [
        "Contract structure",
        "Essential clauses",
        "Drafting principles",
      ],
    },
    {
      month: "Month 2",
      title: "Negotiation Skills",
      topics: [
        "Negotiation strategies",
        "Execution process",
        "Client communication",
      ],
    },
    {
      month: "Month 3",
      title: "International Agreements",
      topics: [
        "Cross-border contracts",
        "Jurisdiction clauses",
        "Commercial agreements",
      ],
    },
    {
      month: "Month 4",
      title: "IP & Technology",
      topics: [
        "Website agreements",
        "Privacy policies",
        "Intellectual property",
      ],
    },
    {
      month: "Month 5",
      title: "Real Estate",
      topics: [
        "Lease agreements",
        "Property transactions",
        "Due diligence",
      ],
    },
    {
      month: "Month 6",
      title: "Business Contracts",
      topics: [
        "Employment contracts",
        "Shareholders agreements",
        "Commercial transactions",
      ],
    },
  ];

  return (
    <section className="curriculum" id="curriculum">
      <div className="container">

        <div className="section-heading">
          <h2>Course Curriculum</h2>

          <p>
            A structured six-month journey from
            contract fundamentals to advanced
            commercial agreements and freelancing.
          </p>
        </div>

        <div className="curriculum-grid">
          {modules.map((module) => (
            <div
              className="module-card"
              key={module.month}
            >
              <span>{module.month}</span>

              <h3>{module.title}</h3>

              <ul>
                {module.topics.map((topic) => (
                  <li key={topic}>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Curriculum;