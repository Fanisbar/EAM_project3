import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Επικοινωνία */}
        <div className="footer-column">
          <h3>Επικοινωνία</h3>
          <p>Διεύθυνση: Ευαγγελιστρίας 2, 10183 Αθήνα</p>
          <p>Email: info@mypet.gr</p>
          <p>Τηλέφωνο: +30 213 164 0000</p>
          <p className="small-spacing">
            Εξυπηρέτηση πελατών:<br />
            Δευτέρα έως Παρασκευή 09:30 - 18:00
          </p>
        </div>

        {/* Γρήγορη Πλοήγηση - Ιδιοκτήτες */}
        <div className="footer-column">
          <h3>Γρήγορη Πλοήγηση - Ιδιοκτήτες</h3>
          {[
            'Τα Κατοικίδιά μου',
            'Νέο Ραντεβού',
            'Τα Ραντεβού μου',
            'Αναζήτηση Κτηνιάτρου',
            'Νέα Δήλωση',
            'Ιστορικό Δηλώσεων',
            'Αξιολογήσεις',
            'Βοήθεια',
          ].map((item) => (
            <a key={item} href="#" className="footer-link">
              {item}
            </a>
          ))}
        </div>

        {/* Γρήγορη Πλοήγηση - Κτηνίατροι */}
        <div className="footer-column">
          <h3>Γρήγορη Πλοήγηση - Κτηνίατροι</h3>
          {[
            'Καταχώρηση νέου ζώου',
            'Ιατρικές πράξεις',
            'Ιστορικά',
            'Δηλώσεις συμβάντων',
            'Διαθεσιμότητα',
            'Ραντεβού',
            'Αξιολογήσεις',
            'Βοήθεια',
          ].map((item) => (
            <a key={item} href="#" className="footer-link">
              {item}
            </a>
          ))}
        </div>

        {/* Νομικά & Σχετικά */}
        <div className="footer-column">
          <h3>Νομικά</h3>
          {[
            'Όροι Χρήσης',
            'Πολιτική Απορρήτου',
            'Cookies',
            'Πολιτική Προστασίας Ζώων',
            'Πνευματικά Δικαιώματα',
          ].map((item) => (
            <a key={item} href="#" className="footer-link">
              {item}
            </a>
          ))}

          <h3 className="section-spacing">Σχετικά με εμάς</h3>
          {[
            'Ποιοι είμαστε',
            'Αποστολή & Όραμα',
            'Η Ομάδα μας',
            'Συνεργασίες',
          ].map((item) => (
            <a key={item} href="#" className="footer-link">
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <a href="/contact" className="footer-cta">
          Έχετε πρόβλημα; <span>Επικοινωνήστε μαζί μας!</span>
        </a>

        <p className="footer-copy">
          © 2025 MyPet. Όλα τα δικαιώματα διατηρούνται. Προστατεύουμε τα δεδομένα
          σας με βάση τον GDPR.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
