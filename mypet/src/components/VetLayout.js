import { NavLink, Outlet } from "react-router-dom";
import { Box, Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import Header from "../components/Header.js";

const drawerWidth = 260;

const navItems = [
  { label: "Αρχική", to: "/vet", end: true },
  { label: "Καταχώριση νέου ζώου", to: "/vet/register-pet" },
  { label: "Ιατρικά ζώων", to: "/vet/medical-records" },
  { label: "Ιατρικές πράξεις", to: "/vet/procedures" },
  { label: "Δηλώσεις συμβάντων", to: "/vet/reports" },
  { label: "Διαθεσιμότητα", to: "/vet/availability" },
  { label: "Ραντεβού", to: "/vet/appointments" },
  { label: "Αξιολογήσεις", to: "/vet/reviews" },
];

export default function VetLayout() {
  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  const isVet = currentUser && currentUser.role === "vet";

  return (
    <>
      <Header />

      <Box sx={{ height: "76px" }} />

      <Box
        sx={{
          display: "flex",
          minHeight: "calc(100vh - 76px)",
        }}
      >
        {isVet && (
          <Drawer
            variant="permanent"
            sx={{
              width: drawerWidth,
              flexShrink: 0,
              "& .MuiDrawer-paper": {
                width: drawerWidth,
                position: "relative",
                bgcolor: "#D9D9D9",
                borderRight: "none",
                display: "flex",
                flexDirection: "column",
              },
            }}
          >
            {/* TOP */}
            <Box sx={{ flex: 1 }}>
              <List disablePadding>
                {navItems.map((item) => (
                  <ListItemButton
                    key={item.to}
                    component={NavLink}
                    to={item.to}
                    end={item.end}
                    sx={{
                      px: 2,
                      py: 2,
                      borderLeft: "4px solid transparent",
                      color: "text.primary",
                      "&.active": {
                        bgcolor: "#eef3ff",
                        borderLeftColor: "primary.main",
                        color: "primary.main",
                        fontWeight: 600,
                      },
                      "&:hover": {
                        bgcolor: "#eef3ff",
                      },
                    }}
                  >
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                ))}
              </List>
            </Box>

            {/* BOTTOM */}
            <Box sx={{ pb: 2 }}>
              <List disablePadding>
                <ListItemButton
                  component={NavLink}
                  to="/vet/help"
                  sx={{
                    px: 2,
                    py: 2,
                    borderLeft: "4px solid transparent",
                    color: "text.primary",
                    "&.active": {
                      bgcolor: "#eef3ff",
                      borderLeftColor: "primary.main",
                      color: "primary.main",
                      fontWeight: 600,
                    },
                    "&:hover": {
                      bgcolor: "#eef3ff",
                    },
                  }}
                >
                  <ListItemText primary="Βοήθεια" />
                </ListItemButton>
              </List>
            </Box>
          </Drawer>
        )}

        {/* CONTENT */}
        <Box
          component="main"
          sx={{
            flex: 1,
            p: 3,
            bgcolor: "background.default",
            overflow: "auto ",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </>
  );
}
