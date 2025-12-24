import { NavLink, Outlet } from "react-router-dom";
import "../styles/VetLayout.css";

export default function VetLayout() {
  return (
    <div className="vet-layout">
      {/* SIDEBAR */}
     <aside className="vet-sidebar">
  <nav className="sidebar-main">
    <NavLink to="/vet" end>Αρχική</NavLink>
    <NavLink to="/vet/register-pet">Καταχώρηση νέου ζώου</NavLink>
    <NavLink to="/vet/medical-records">Ιατρικό ιστορικό</NavLink>
    <NavLink to="/vet/procedures">Ιατρικές πράξεις</NavLink>
    <NavLink to="/vet/availability">Διαθεσιμότητα</NavLink>
    <NavLink to="/vet/appointments">Ραντεβού</NavLink>
    <NavLink to="/vet/reviews">Αξιολογήσεις</NavLink>
  </nav>

  <nav className="sidebar-bottom">
    <NavLink to="/vet/help">Βοήθεια</NavLink>
  </nav>
</aside>


      {/* CONTENT */}
      <main className="vet-content">
        <Outlet />
      </main>
    </div>
  );
}
