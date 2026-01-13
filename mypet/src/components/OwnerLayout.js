import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Box, Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import Header from "../components/Header.js";

const drawerWidth = 260;

const navItems = [
  { label: "Αρχική", to: "/owner", end: true },
  { label: "Τα Κατοικίδιά σας", to: "/owner/my_pets" },
  { label: "Τα Ραντεβού σας", to: "/owner/appointments" },
  { label: "Αναζήτηση Κτηνιάτρου", to: "/owner/find_vets" },
  { label: "Νέα Δήλωση", to: "/owner/reports/new" },
  { label: "Ιστορικό Δηλώσεων", to: "/owner/history" },
  { label: "Αξιολογήσεις", to: "/owner/reviews" },
];

function OwnerLayout() {
  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  const isOwner = currentUser && currentUser.role === "owner";

  return (
    <>
      <Header />

      <Box
        sx={{
          display: "flex",
          flex: 1,
          minHeight: 0,
          paddingTop: "76px",
        }}
      />

      {/* PAGE LAYOUT */}
      <Box
        sx={{
          display: "flex",
          minHeight: "calc(100vh - 76px)",
        }}
      >
        {isOwner && (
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
                      "&.active": {
                        bgcolor: "#e6f0ff",
                        borderLeftColor: "primary.main",
                        color: "primary.main",
                        fontWeight: 600,
                      },
                      "&:hover": { bgcolor: "#e6f0ff" },
                    }}
                  >
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                ))}
              </List>
            </Box>

            <Box sx={{ pb: 2 }}>
              <List disablePadding>
                <ListItemButton
                  component={NavLink}
                  to="/owner/help"
                  sx={{
                    px: 2,
                    py: 2,
                    borderLeft: "4px solid transparent",
                    "&.active": {
                      bgcolor: "#e6f0ff",
                      borderLeftColor: "primary.main",
                      color: "primary.main",
                      fontWeight: 600,
                    },
                    "&:hover": { bgcolor: "#e6f0ff" },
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
            overflow: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </>
  );
}

export default OwnerLayout;
