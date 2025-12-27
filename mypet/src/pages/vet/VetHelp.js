import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/VetHelp.css";

const faqs = [
  "Πώς καταχωρώ μία ιατρική πράξη;",
  "Πώς εκτυπώνω το βιβλιάριο υγείας;",
  "Πώς προσθέτω νέο κατοικίδιο;",
  "Πώς δηλώνω διαθεσιμότητα για ραντεβού;",
];

export default function VetHelp() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="vet-help">
      {/* top row */}
      <div className="vet-help-top">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Επιστροφή
        </button>

        <div className="breadcrumb">
          <Link to="/">Αρχική</Link>
          <span>›</span>
          <span>Κτηνίατρος</span>
          <span>›</span>
          <span className="current">Βοήθεια</span>
        </div>
      </div>

      <h1>Βοήθεια</h1>

      {/* FAQ */}
      <section className="faq">
        <h2>Συχνές Ερωτήσεις (FAQ)</h2>

        <ul className="faq-list">
          {faqs.map((q, i) => (
            <li key={i} className="faq-item">
              <button
                className="faq-question"
                onClick={() => toggle(i)}
              >
                {q}
                <span className="arrow">
                  {openIndex === i ? "▲" : "▼"}
                </span>
              </button>

              {openIndex === i && (
                <div className="faq-answer">
                  Εδώ θα εμφανίζεται η απάντηση της ερώτησης.
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Guides */}
      <section className="guides">
        <h2>Οδηγοί (βήμα - βήμα)</h2>
        <ul>
          <li>Ιστορικό – Πλήρης οδηγός</li>
          <li>Διαθεσιμότητα – Πώς να ορίσεις ωράρια και υπηρεσίες</li>
          <li>Ιατρικές πράξεις – Πώς να τις καταχωρείς σωστά</li>
          <li>Προβολή & επεξεργασία ραντεβού</li>
        </ul>
      </section>

      {/* Contact */}
      <p className="contact-cta">
        Έχετε να αναφέρετε πρόβλημα;{" "}
        <Link to="/contact">Επικοινωνήστε μαζί μας!</Link>
      </p>
    </div>
  );
}
