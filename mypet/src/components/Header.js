import React from "react";
import { Link, useNavigate } from "react-router-dom";
import PetLogo from "../media/mypet_logo_white.png";
import "../styles/Header.css";

import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Menu,
  MenuItem,
  Typography,
  IconButton,
} from "@mui/material";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const navigationMenu_general = [
  {
    label: "Κτηνίατροι",
    items: [
      { text: "Καταχώριση νέου ζώου", path: "/vet/register-pet" },
      { text: "Ιατρικές πράξεις", path: "/vet/procedures" },
      { text: "Ιστορικά", path: "/vet/medical-records" },
      { text: "Δηλώσεις συμβάντων", path: "/vet/reports" },
      { text: "Διαθεσιμότητα", path: "/vet/availability" },
      { text: "Ραντεβού", path: "/vet/appointments" },
      { text: "Αξιολογήσεις", path: "/vet/reviews" },
    ],
  },
  {
    label: "Ιδιοκτήτες",
    items: [
      { text: "Τα Κατοικίδια σας", path: "/owner/my_pets" },
      { text: "Τα ραντεβού σας", path: "/owner/appointments" },
      { text: "Νέα Δήλωση", path: "/owner/reports/new" },
      { text: "Αναζήτηση Κτηνιάτρου", path: "/find_vets" },
      { text: "Ιστορικό Δηλώσεων", path: "/owner/history" },
      { text: "Αξιολογήσεις", path: "/owner/reviews" },
    ],
  },
  {
    label: "Χαμένα κατοικίδια",
    path: "/all_lost_pets",
    isButton: true,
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

const navigationMenu_vet = [
  {
    label: "Κτηνίατροι",
    items: [
      { text: "Καταχώριση νέου ζώου", path: "/vet/register-pet" },
      { text: "Ιατρικές πράξεις", path: "/vet/procedures" },
      { text: "Ιστορικά", path: "/vet/medical-records" },
      { text: "Δηλώσεις συμβάντων", path: "/vet/reports" },
      { text: "Διαθεσιμότητα", path: "/vet/availability" },
      { text: "Ραντεβού", path: "/vet/appointments" },
      { text: "Αξιολογήσεις", path: "/vet/reviews" },
    ],
  },
  {
    label: "Χαμένα κατοικίδια",
    path: "/all_lost_pets",
    isButton: true,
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

const navigationMenu_owner = [
  {
    label: "Ιδιοκτήτες",
    items: [
      { text: "Τα Κατοικίδια σας", path: "/owner/my_pets" },
      { text: "Τα ραντεβού σας", path: "/owner/appointments" },
      { text: "Νέα Δήλωση", path: "/owner/reports/new" },
      { text: "Αναζήτηση Κτηνιάτρου", path: "/owner/find_vets" },
      { text: "Ιστορικό Δηλώσεων", path: "/owner/history" },
      { text: "Αξιολογήσεις", path: "/owner/reviews" },
    ],
  },
  {
    label: "Χαμένα κατοικίδια",
    path: "/all_lost_pets",
    isButton: true,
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

let navigationMenu = [];

export default function Header() {
  const navigate = useNavigate();

  // dropdown menus
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [activeMenu, setActiveMenu] = React.useState(null);

  // user menu
  const [userMenuAnchor, setUserMenuAnchor] = React.useState(null);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  if (!user) {
    navigationMenu = navigationMenu_general;
  } else if (user.role === "owner") {
    navigationMenu = navigationMenu_owner;
  } else if (user.role === "vet") {
    navigationMenu = navigationMenu_vet;
  }

  const displayName = user
    ? user.firstName && user.lastName
      ? `${user.firstName} ${user.lastName}`.toUpperCase()
      : user.role === "vet"
      ? "ΚΤΗΝΙΑΤΡΟΣ"
      : "ΙΔΙΟΚΤΗΤΗΣ"
    : "";

  const handleOpenMenu = (event, label) => {
    setAnchorEl(event.currentTarget);
    setActiveMenu(label);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setActiveMenu(null);
  };

  const handleOpenUserMenu = (e) => {
    setUserMenuAnchor(e.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setUserMenuAnchor(null);
  };

  const handleProfile = () => {
    handleCloseUserMenu();
    navigate(user.role === "vet" ? "/vet/profile" : "/owner/profile");
  };

  const handleUserHome = () => {
    if (user.role === "owner") {
      navigate("/owner");
    } else if (user.role === "vet") {
      navigate("/vet");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    handleCloseUserMenu();
    navigate("/");
  };

  return (
    <AppBar position="fixed" className="header-appbar">
      <Toolbar className="header-toolbar">
        {/* LEFT SIDE */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Link to="/" style={{ display: "flex", alignItems: "center" }}>
            <img src={PetLogo} alt="MyPet Logo" className="header-logo" />
          </Link>

          {navigationMenu.map((menu) => {
            // button
            if (menu.isButton) {
              return (
                <Button
                  key={menu.label}
                  color="inherit"
                  component={Link}
                  to={menu.path}
                  className="header-nav-button"
                >
                  {menu.label}
                </Button>
              );
            }
            // dropdown menu
            return (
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
                  disableScrollLock
                  slotProps={{
                    paper: { className: "dropdown-menu-paper" },
                  }}
                >
                  {menu.items &&
                    menu.items.map((item) => (
                      <MenuItem
                        key={item.text}
                        component={Link}
                        to={item.path}
                        onClick={handleCloseMenu}
                        className="dropdown-item"
                      >
                        {item.text}
                      </MenuItem>
                    ))}
                </Menu>
              </Box>
            );
          })}

          <Button
            color="inherit"
            component={Link}
            to="/contact"
            className="header-nav-button"
          >
            Επικοινωνία
          </Button>
        </Box>

        {/* RIGHT SIDE */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {!user ? (
            <>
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
            </>
          ) : (
            <>
              <Typography
                sx={{
                  color: "primary.contrastText",
                  fontWeight: 750,
                  cursor: "pointer",
                }}
                onClick={handleUserHome}
              >
                {displayName}
              </Typography>

              <IconButton
                size="small"
                onClick={handleOpenUserMenu}
                sx={{ color: "primary.contrastText" }}
              >
                <MoreVertIcon />
              </IconButton>

              <Menu
                anchorEl={userMenuAnchor}
                open={Boolean(userMenuAnchor)}
                onClose={handleCloseUserMenu}
              >
                <MenuItem onClick={handleProfile}>Προφίλ</MenuItem>
                <MenuItem onClick={handleLogout}>Αποσύνδεση</MenuItem>
              </Menu>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
