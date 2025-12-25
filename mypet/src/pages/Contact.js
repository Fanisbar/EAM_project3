import React from "react";
import "../styles/Contact.css";
import Header from "../components/Header";

function Contact() {
  return (
    <main className="contact-container">
      <Header />

      {/* Breadcrumbs */}
      <div className="contact-breadcrumbs">
        <a href="/" className="contact-back">← Επιστροφή</a>
        <span>Αρχική &gt; Επικοινωνία</span>
      </div>

      <h1 className="contact-title">
        Επικοινωνήστε κατευθείαν με την ομάδα του myPet
        συμπληρώνοντας την παρακάτω φόρμα.
      </h1>

      <div className="contact-grid">
        {/* LEFT: FORM */}
        <form className="contact-form">
          <label>
            Θέμα επικοινωνίας (*)
            <select required>
              <option value="">Έναρξη</option>
              <option>Γενική Ερώτηση</option>
              <option>Τεχνικό Πρόβλημα</option>
              <option>Συνεργασία</option>
            </select>
          </label>

          <label>
            Πώς μπορούμε να εξυπηρετήσουμε; (*)
            <textarea
              placeholder="Πληκτρολογήστε το μήνυμά σας"
              required
            />
          </label>

          <h3 className="section-title">Προσωπικά στοιχεία</h3>

          <div className="two-columns">
            <label>
              Όνομα
              <input type="text" placeholder="Μαρία" />
            </label>

            <label>
              Επίθετο
              <input type="text" placeholder="Γεωργίου" />
            </label>
          </div>

          <div className="two-columns">
            <label>
              Τηλέφωνο
              <input type="tel" placeholder="+30 6900000000" />
            </label>

            <label>
              Email
              <input type="email" placeholder="mary@mail.com" />
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Υποβολή
          </button>
        </form>

        {/* RIGHT: MAP + INFO */}
        <div className="contact-info">
          <div className="map-wrapper">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Ευαγγελιστρίας%202,%20Αθήνα&output=embed"
              loading="lazy"
            />
          </div>

          <div className="info-box">
            <div>
              <strong>Διεύθυνση</strong>
              <p>Ευαγγελιστρίας 2, 10183, Αθήνα</p>
            </div>

            <div>
              <strong>Email</strong>
              <p>info@mypet.gr</p>
            </div>

            <div>
              <strong>Τηλέφωνο</strong>
              <p>+30 213 164 0000</p>
            </div>

            <div>
              <strong>Εξυπηρέτηση πελατών</strong>
              <p>Δευτέρα έως Παρασκευή 09:30 - 18:00</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;
