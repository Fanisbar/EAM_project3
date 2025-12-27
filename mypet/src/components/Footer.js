import React from "react";
import "../styles/Footer.css";
import { Link } from "react-router-dom";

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

        {/* Ιδιοκτήτες */}
        <div className="footer-column">
          <h3>Γρήγορη Πλοήγηση - Ιδιοκτήτες</h3>
          <Link to="/my-pets" className="footer-link">Τα Κατοικίδιά μου</Link>
          <Link to="/new-appointment" className="footer-link">Νέο Ραντεβού</Link>
          <Link to="/my-appointments" className="footer-link">Τα Ραντεβού μου</Link>
          <Link to="/vet-search" className="footer-link">Αναζήτηση Κτηνιάτρου</Link>
          <Link to="/new-report" className="footer-link">Νέα Δήλωση</Link>
          <Link to="/reports-history" className="footer-link">Ιστορικό Δηλώσεων</Link>
          <Link to="/reviews" className="footer-link">Αξιολογήσεις</Link>
          <Link to="/owner/help" className="footer-link">Βοήθεια</Link>
        </div>

        {/* Κτηνίατροι */}
        <div className="footer-column">
          <h3>Γρήγορη Πλοήγηση - Κτηνίατροι</h3>
          <Link to="/register-pet" className="footer-link">Καταχώρηση νέου ζώου</Link>
          <Link to="/medical-actions" className="footer-link">Ιατρικές πράξεις</Link>
          <Link to="/records" className="footer-link">Ιστορικά</Link>
          <Link to="/incidents" className="footer-link">Δηλώσεις συμβάντων</Link>
          <Link to="/availability" className="footer-link">Διαθεσιμότητα</Link>
          <Link to="/appointments" className="footer-link">Ραντεβού</Link>
          <Link to="/vet-reviews" className="footer-link">Αξιολογήσεις</Link>
          <Link to="/vet/help" className="footer-link">Βοήθεια</Link>
        </div>

        {/* Νομικά & About */}
        <div className="footer-column">
          <h3>Νομικά</h3>
          <Link to="/terms" className="footer-link">Όροι Χρήσης</Link>
          <Link to="/privacy" className="footer-link">Πολιτική Απορρήτου</Link>
          <Link to="/cookies" className="footer-link">Cookies</Link>
          <Link to="/animal-policy" className="footer-link">Πολιτική Προστασίας Ζώων</Link>
          <Link to="/copyright" className="footer-link">Πνευματικά Δικαιώματα</Link>

          <h3 className="section-spacing">Σχετικά με εμάς</h3>
          <Link to="/about" className="footer-link">Ποιοι είμαστε</Link>
          <Link to="/mission" className="footer-link">Αποστολή & Όραμα</Link>
          <Link to="/team" className="footer-link">Η Ομάδα μας</Link>
          <Link to="/partners" className="footer-link">Συνεργασίες</Link>
        </div>
      </div>

      {/* CTA */}
      <div className="footer-bottom">
        <Link to="/contact" className="footer-cta">
          Έχετε πρόβλημα; <span>Επικοινωνήστε μαζί μας!</span>
        </Link>

        <p className="footer-copy">
          © 2025 MyPet. Όλα τα δικαιώματα διατηρούνται. Προστατεύουμε τα δεδομένα
          σας με βάση τον GDPR.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
