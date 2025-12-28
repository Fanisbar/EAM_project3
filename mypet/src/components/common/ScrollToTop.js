import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Κάθε φορά που αλλάζει το path, πήγαινε στην κορυφή
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // Δεν επιστρέφει τίποτα
}
