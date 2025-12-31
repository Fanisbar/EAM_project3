import React from "react";
import { Link, useNavigate } from "react-router-dom";
import PetLogo from "../media/mypet_logo_white.png";
import "../styles/Header.css";

import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Button,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";

export default function HeaderAuth() {
  const navigate = useNavigate();
  const [userMenuAnchor, setUserMenuAnchor] = React.useState(null);

  // SINGLE source of truth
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
    navigate("/login");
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
            to="/"
            className="header-nav-button"
          >
            Αρχική
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/about/who"
            className="header-nav-button"
          >
            Σχετικά με εμάς
          </Button>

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
