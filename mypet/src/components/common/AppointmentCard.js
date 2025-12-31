import React from "react";
import { Card, Grid, Typography, Chip, Box } from "@mui/material";

const AppointmentCard = ({
  time,
  status,
  title, // Π.χ. Όνομα Ιδιοκτήτη ή Κτηνιάτρου
  subtitle, // Π.χ. Όνομα Κατοικιδίου ή Ειδικότητα
  details, // Π.χ. Αιτία επίσκεψης ή Διεύθυνση
  actions, // Τα κουμπιά ενεργειών (Accept, Cancel, Review κτλ)
  children, // Για extra περιεχόμενο (π.χ. Collapse)
}) => {
  // Καθορισμός χρωμάτων βάσει status
  let statusColor = "warning";
  let statusLabel = "Εκκρεμεί";
  let borderColor = "#f57c00"; // πορτοκαλί

  if (status === "confirmed") {
    statusColor = "success";
    statusLabel = "Επιβεβαιωμένο";
    borderColor = "#3bb54a"; // πράσινο
  } else if (status === "cancelled") {
    statusColor = "error";
    statusLabel = "Ακυρωμένο";
    borderColor = "#d32f2f"; // κόκκινο
  }
  if (status === "completed") {
    statusColor = "default";
    statusLabel = "Ολοκληρωμένο";
    borderColor = "#9e9e9e"; // γκρι
  }

  return (
    <Card
      elevation={3}
      sx={{
        p: 4,
        borderLeft: `12px solid ${borderColor}`,
        borderRadius: 3,
        minHeight: "200px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        mb: 3, // Margin bottom για απόσταση μεταξύ καρτών
      }}
    >
      <Grid container spacing={3} alignItems="center">
        {/* 1. Αριστερά: Ώρα & Status */}
        <Grid item xs={12} sm={3} sx={{ textAlign: "center" }}>
          <Typography variant="h3" fontWeight="900" color="primary.main">
            {time}
          </Typography>
          <Chip
            label={statusLabel}
            color={statusColor}
            sx={{ mt: 1, fontSize: "1rem", height: 32, fontWeight: "bold" }}
          />
        </Grid>

        {/* 2. Μέση: Κύριες Πληροφορίες */}
        <Grid item xs={12} sm={5}>
          <Typography variant="h5" fontWeight="bold">
            {title}
          </Typography>

          <Box sx={{ mt: 1 }}>{subtitle}</Box>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 1, fontStyle: "italic" }}
          >
            {details}
          </Typography>
        </Grid>

        {/* 3. Δεξιά: Ενέργειες (Κουμπιά) */}
        <Grid
          item
          xs={12}
          sm={4}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          {actions}
        </Grid>
      </Grid>

      {/* 4. Extra Content (π.χ. Collapse details) */}
      {children && <Box sx={{ width: "100%", mt: 2 }}>{children}</Box>}
    </Card>
  );
};

export default AppointmentCard;
