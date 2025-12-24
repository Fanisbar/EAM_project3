import React from "react";
import { Link } from "react-router-dom";
import PetLogo from "../media/mypet_logo_white.png";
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
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "#1E2B5D",
        boxShadow: "none",
        width: "100%",
        left: 0,
        top: 0,
        zIndex: 1100,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", height: "90px", px: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Link to="/" style={{ display: "flex", alignItems: "center" }}>
            <img
              src={PetLogo}
              alt="MyPet Logo"
              style={{ height: "70px", width: "auto", transition: "0.3s" }}
            />
          </Link>

          {navigationMenu.map((menu) => (
            <Box key={menu.label}>
              <Button
                color="inherit"
                endIcon={
                  activeMenu === menu.label ? (
                    <KeyboardArrowUpIcon />
                  ) : (
                    <KeyboardArrowDownIcon />
                  )
                }
                onClick={(e) => handleOpenMenu(e, menu.label)}
                sx={{
                  textTransform: "none",
                  fontSize: "1.05rem",
                  fontWeight: 500,
                }}
              >
                {menu.label}
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={activeMenu === menu.label}
                onClose={handleCloseMenu}
                disableScrollLock={true}
                slotProps={{
                  paper: {
                    sx: {
                      backgroundColor: "#1E2B5D",
                      color: "white",
                      minWidth: "220px",
                      marginTop: "12px",
                      borderRadius: "8px",
                      boxShadow: "0px 10px 30px rgba(0,0,0,0.4)",
                      "& .MuiMenuItem-root": {
                        fontSize: "0.95rem",
                        py: 1.5,
                        "&:hover": { backgroundColor: "#2a3c7d" },
                      },
                    },
                  },
                }}
              >
                {menu.items.map((item) => (
                  <MenuItem key={item} onClick={handleCloseMenu}>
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
            sx={{ textTransform: "none", fontSize: "1.05rem" }}
          >
            Επικοινωνία
          </Button>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            component={Link}
            to="/register"
            sx={{
              backgroundColor: "#4f6ef7",
              textTransform: "none",
              borderRadius: "8px",
              px: 4,
              fontSize: "1rem",
            }}
          >
            Εγγραφή
          </Button>
          <Button
            variant="contained"
            component={Link}
            to="/login"
            sx={{
              backgroundColor: "#1e88e5",
              textTransform: "none",
              borderRadius: "8px",
              px: 4,
              fontSize: "1rem",
            }}
          >
            Είσοδος
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
