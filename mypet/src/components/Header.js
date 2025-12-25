import React from "react";
import { Link } from "react-router-dom";
import PetLogo from "../media/mypet_logo_white.png";
import "../styles/Header.css";
import { AppBar, Toolbar, Button, Box, Menu, MenuItem } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const navigationMenu = [
  {
    label: "Κτηνίατροι",
    items: [
      { text: "Καταχώριση νέου ζώου", path: "/vet/register" },
      { text: "Ιατρικές πράξεις", path: "/vet/records" },
      { text: "Ιστορικά", path: "/vet/history" },
      { text: "Δηλώσεις συμβάντων", path: "/vet/reports" },
      { text: "Διαθεσιμότητα", path: "/vet/availability" },
      { text: "Ραντεβού", path: "/vet/appointments" },
      { text: "Αξιολογήσεις", path: "/vet/reviews" },
    ],
  },
  {
    label: "Ιδιοκτήτες",
    items: [
      { text: "Τα Κατοικίδια σας", path: "/mypets" },
      { text: "Νέο Ραντεβού", path: "/owner/new-appointment" },
      { text: "Τα ραντεβού μου", path: "/owner/appointments" },
      { text: "Αναζήτηση Κτηνιάτρου", path: "/vet_search" },
      { text: "Νέα Δήλωση", path: "/owner/lost-found" },
      { text: "Ιστορικό Δηλώσεων", path: "/owner/history" },
      { text: "Αξιολογήσεις", path: "/owner/reviews" },
    ],
  },
  {
    label: "Σχετικά με εμάς",
    items: [
      { text: "Ποιοι είμαστε", path: "/about/who" },
      { text: "Αποστολή & Όραμα", path: "/about/mission" },
      { text: "Η ομάδα μας", path: "/about/team" },
      { text: "Συνεργασίες", path: "/about/partners" },
    ],
  },
];

export default function Header() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [activeMenu, setActiveMenu] = React.useState(null);

  const handleOpenMenu = (event, label) => {
    setAnchorEl(event.currentTarget);
    setActiveMenu(label);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setActiveMenu(null);
  };

  return (
    <AppBar position="fixed" className="header-appbar">
      <Toolbar className="header-toolbar">
        <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Link to="/" style={{ display: "flex", alignItems: "center" }}>
            <img src={PetLogo} alt="MyPet Logo" className="header-logo" />
          </Link>

          {navigationMenu.map((menu) => (
            <Box key={menu.label}>
              <Button
                color="inherit"
                className="header-nav-button"
                endIcon={
                  activeMenu === menu.label ? (
                    <KeyboardArrowUpIcon />
                  ) : (
                    <KeyboardArrowDownIcon />
                  )
                }
                onClick={(e) => handleOpenMenu(e, menu.label)}
              >
                {menu.label}
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={activeMenu === menu.label}
                onClose={handleCloseMenu}
                disableScrollLock={true}
                slotProps={{
                  paper: { className: "dropdown-menu-paper" },
                }}
              >
                {menu.items.map((item) => (
                  <MenuItem
                    key={item.text}
                    onClick={handleCloseMenu}
                    className="dropdown-item"
                    component={Link} // Κάνουμε το MenuItem να λειτουργεί ως Link
                    to={item.path} // Ορίζουμε τη διαδρομή
                  >
                    {item.text}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          ))}

          <Button
            color="inherit"
            component={Link}
            to="/contact"
            className="header-nav-button"
          >
            Επικοινωνία
          </Button>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            component={Link}
            to="/register"
            className="btn-register"
          >
            Εγγραφή
          </Button>
          <Button
            variant="contained"
            component={Link}
            to="/login"
            className="btn-login"
          >
            Είσοδος
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
