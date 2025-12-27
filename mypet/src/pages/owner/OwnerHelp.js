import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/OwnerHelp.css";

const faqs = [
  "Πώς προσθέτω νέο κατοικίδιο;",
  "Πώς κλείνω ραντεβού με κτηνίατρο;",
  "Πώς βλέπω το βιβλιάριο υγείας;",
  "Πώς δηλώνω απώλεια ή εύρεση κατοικιδίου;",
];

export default function OwnerHelp() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="owner-help">
      {/* Top row */}
      <div className="owner-help-top">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Επιστροφή
        </button>

        <div className="breadcrumb">
          <Link to="/">Αρχική</Link>
          <span>›</span>
          <span>Ιδιοκτήτης</span>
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
          <li>Κατοικίδια – Προσθήκη και διαχείριση</li>
          <li>Ραντεβού – Κλείσιμο και παρακολούθηση</li>
          <li>Βιβλιάριο υγείας – Προβολή και εκτύπωση</li>
          <li>Δηλώσεις – Απώλεια, εύρεση και ιστορικό</li>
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
