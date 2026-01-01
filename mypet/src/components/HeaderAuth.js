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

const aboutMenu = [
  { text: "Ποιοι είμαστε", path: "/about/who" },
  { text: "Αποστολή & Όραμα", path: "/about/mission" },
  { text: "Η ομάδα μας", path: "/about/team" },
  { text: "Συνεργασίες", path: "/about/partners" },
];

export default function HeaderAuth() {
  const navigate = useNavigate();

  // about dropdown
  const [aboutAnchor, setAboutAnchor] = React.useState(null);

  // user menu
  const [userMenuAnchor, setUserMenuAnchor] = React.useState(null);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const displayName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`.toUpperCase()
      : user?.role === "vet"
      ? "ΚΤΗΝΙΑΤΡΟΣ"
      : "ΙΔΙΟΚΤΗΤΗΣ";

  const handleProfile = () => {
    setUserMenuAnchor(null);
    navigate(user.role === "vet" ? "/vet/profile" : "/owner/profile");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUserMenuAnchor(null);
    navigate("/");
  };

  return (
    <AppBar position="fixed" className="header-appbar">
      <Toolbar className="header-toolbar">
        {/* LEFT */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Link to="/" style={{ display: "flex", alignItems: "center" }}>
            <img src={PetLogo} alt="MyPet Logo" className="header-logo" />
          </Link>

          <Button
            color="inherit"
            component={Link}
            to={user ? (user.role === "vet" ? "/vet" : "/owner") : "/"}
            className="header-nav-button"
          >
            Αρχική
          </Button>

          {/* ABOUT DROPDOWN */}
          <Box>
            <Button
              color="inherit"
              className="header-nav-button"
              endIcon={
                aboutAnchor ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
              }
              onClick={(e) => setAboutAnchor(e.currentTarget)}
            >
              Σχετικά με εμάς
            </Button>

            <Menu
              anchorEl={aboutAnchor}
              open={Boolean(aboutAnchor)}
              onClose={() => setAboutAnchor(null)}
              disableScrollLock
              slotProps={{
                paper: { className: "dropdown-menu-paper" },
              }}
            >
              {aboutMenu.map((item) => (
                <MenuItem
                  key={item.text}
                  component={Link}
                  to={item.path}
                  onClick={() => setAboutAnchor(null)}
                  className="dropdown-item"
                >
                  {item.text}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Button
            color="inherit"
            component={Link}
            to="/contact"
            className="header-nav-button"
          >
            Επικοινωνία
          </Button>
        </Box>

        {/* RIGHT */}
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
                }}
              >
                {displayName}
              </Typography>

              <IconButton
                size="small"
                onClick={(e) => setUserMenuAnchor(e.currentTarget)}
                sx={{ color: "primary.contrastText" }}
              >
                <MoreVertIcon />
              </IconButton>

              <Menu
                anchorEl={userMenuAnchor}
                open={Boolean(userMenuAnchor)}
                onClose={() => setUserMenuAnchor(null)}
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
