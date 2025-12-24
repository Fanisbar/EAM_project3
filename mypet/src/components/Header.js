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
      "Καταχώριση νέου ζώου",
      "Ιατρικές πράξεις",
      "Ιστορικά",
      "Δηλώσεις συμβάντων",
      "Διαθεσιμότητα",
      "Ραντεβού",
      "Αξιολογήσεις",
    ],
  },
  {
    label: "Ιδιοκτήτες",
    items: [
      "Τα Κατοικίδια σας",
      "Νέο Ραντεβού",
      "Τα ραντεβού μου",
      "Αναζήτηση Κτηνιάτρου",
      "Νέα Δήλωση",
      "Ιστορικό Δηλώσεων",
      "Αξιολογήσεις",
    ],
  },
  {
    label: "Σχετικά με εμάς",
    items: ["Ποιοι είμαστε", "Αποστολή & Όραμα", "Η ομάδα μας", "Συνεργασίες"],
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
                    key={item}
                    onClick={handleCloseMenu}
                    className="dropdown-item"
                  >
                    {item}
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
