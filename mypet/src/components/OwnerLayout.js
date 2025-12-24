import { NavLink, Outlet } from "react-router-dom";
import "../styles/OwnerLayout.css";

function OwnerLayout() {
  return (

    <div className="owner-layout">
      {/* SIDEBAR */}
      <aside className="owner-sidebar">
        <nav className="sidebar-main">
          <NavLink to="/owner" end>Αρχική</NavLink>
          <NavLink to="/owner/pets">Τα Κατοικίδιά σας</NavLink>
          <NavLink to="/owner/appointments">Τα Ραντεβού σας</NavLink>
          <NavLink to="/owner/vets">Αναζήτηση Κτηνιάτρου</NavLink>
          <NavLink to="/owner/reports">Νέα Δήλωση</NavLink>
          <NavLink to="/owner/history">Ιστορικό Δηλώσεων</NavLink>
          <NavLink to="/owner/reviews">Αξιολογήσεις</NavLink>
        </nav>

        <nav className="sidebar-bottom">
          <NavLink to="/owner/help">Βοήθεια</NavLink>
        </nav>
      </aside>


      {/* PAGE CONTENT */}
      <main className="owner-content">
        <Outlet />
      </main>
    </div>
  );
}

export default OwnerLayout;
