import "./FAQ.css";
import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "Is this course beginner-friendly?",
      answer:
        "Yes. The course starts from fundamentals and gradually progresses to advanced commercial agreements."
    },
    {
      question: "Are recordings available?",
      answer:
        "Yes. Recordings and learning materials remain accessible for future reference."
    },
    {
      question: "Is freelancing training included?",
      answer:
        "Yes. The course includes practical guidance on building freelancing opportunities and acquiring clients."
    },
    {
      question: "How much time should I dedicate weekly?",
      answer:
        "Around 4-6 hours per week is sufficient to attend sessions and complete assignments."
    }
  ];

  const [active, setActive] = useState(null);

  return (
    <section className="faq" id="faq">
      <div className="container">

        <div className="section-heading">
          <h2>Frequently Asked Questions</h2>
          <p>
            Everything you need to know before enrolling.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>

              <button
                className="faq-question"
                onClick={() =>
                  setActive(active === index ? null : index)
                }
              >
                {faq.question}
                <span>
                  {active === index ? "−" : "+"}
                </span>
              </button>

              {active === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;