
import "../../styles/VetHome.css";

export default function VetHome() {
  return (
    <div className="vet-home">
      <h1>Μία πλατφόρμα για όλες τις υποχρεώσεις σας ως κτηνίατρος</h1>

      <div className="vet-home-content">
        <ul className="timeline">
          <li>Καταχωρήστε εύκολα και γρήγορα ένα νέο κατοικίδιο στον ιδιοκτήτη του</li>
          <li>Καταγράψτε και διαχειριστείτε ιατρικές πράξεις όπως εμβολιασμοί και χειρουργεία</li>
          <li>Δείτε ή εκτυπώστε το ιστορικό των κατοικιδίων</li>
          <li>Δηλώστε σημαντικά συμβάντα όπως υιοθεσία και μεταβίβαση</li>
          <li>Δηλώστε και επεξεργαστείτε τη διαθεσιμότητά σας σε μέρες και ώρες</li>
          <li>Δείτε τα προγραμματισμένα ραντεβού σας</li>
          <li>Δείτε πώς σας αξιολογούν οι ιδιοκτήτες κατοικιδίων</li>
        </ul>

        <div className="timeline-icons">
          {/* <span>🐶</span>
          <span>💉</span>
          <span>📄</span>
          <span>🤝</span>
          <span>📅</span>
          <span>⏰</span>
          <span>⭐</span> */}
        </div>
      </div>
    </div>
  );
}
