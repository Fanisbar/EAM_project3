import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Stack,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Card,
  Chip,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import "dayjs/locale/el";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PetsIcon from "@mui/icons-material/Pets";

import Navigation from "../../components/Navigation";

dayjs.locale("el");

/* ================= MOCK DATA ================= */

const initialAppointments = [
  {
    id: 1,
    time: "09:00",
    ownerName: "Λουκάς Παύλου",
    petName: "Μάξιμος",
    petType: "Σκύλος",
    reason: "Ετήσιος εμβολιασμός",
    dateObj: dayjs(),
    status: "pending",
  },
  {
    id: 2,
    time: "11:30",
    ownerName: "Μαρία Γεωργίου",
    petName: "Μπιάνκα",
    petType: "Γάτα",
    reason: "Εξέταση ρουτίνας",
    dateObj: dayjs(),
    status: "confirmed",
  },
  {
    id: 3,
    time: "17:00",
    ownerName: "Γιώργος Οικονόμου",
    petName: "Ρεξ",
    petType: "Σκύλος",
    reason: "Τραυματισμός άκρου",
    dateObj: dayjs().add(1, "day"),
    status: "pending",
  },
];

/* ================= COMPONENT ================= */

const VetAppointments = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [appointments, setAppointments] = useState(initialAppointments);
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const dailyAppointments = appointments.filter((app) =>
    app.dateObj.isSame(selectedDate, "day")
  );

  /* ================= HANDLERS ================= */

  const handleAccept = (id) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: "confirmed" } : app))
    );
    setSnackbarMessage("Το ραντεβού επιβεβαιώθηκε.");
    setSnackbarOpen(true);
  };

  const handleCancelClick = (id) => {
    setSelectedAppId(id);
    setOpenCancelDialog(true);
  };

  const confirmCancel = () => {
    setAppointments((prev) =>
      prev.map((app) =>
        app.id === selectedAppId ? { ...app, status: "cancelled" } : app
      )
    );
    setOpenCancelDialog(false);
    setSelectedAppId(null);
    setSnackbarMessage("Το ραντεβού ακυρώθηκε.");
    setSnackbarOpen(true);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="el">
      <Box>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/vet"
          crumbs={[
            { label: "Αρχική", path: "/" },
            { label: "Κτηνίατρος", path: "/vet" },
            { label: "Προγραμματισμένα Ραντεβού" },
          ]}
        />

        <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
          {/* TITLE */}
          <Typography variant="h2" sx={{ mb: 1 }}>
            Προγραμματισμένα Ραντεβού
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Διαχείριση του ημερήσιου προγράμματος
          </Typography>

          {/* MAIN CONTENT (Paper) */}
          <Paper sx={{ p: 3, width: "100%", boxSizing: "border-box" }}>
            {/* TOOLBAR */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
              sx={{ mb: 4, width: "100%" }}
            >
              {/* Left: Summary Stats */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  width: "100%",
                }}
              >
                <Typography variant="h6" color="text.secondary">
                  Σύνολο: {dailyAppointments.length}
                </Typography>
                {dailyAppointments.length > 0 && (
                  <Box
                    sx={{ bgcolor: "#e3f2fd", px: 2, py: 0.5, borderRadius: 2 }}
                  >
                    <Typography
                      fontWeight="bold"
                      variant="body2"
                      color="primary"
                    >
                      {selectedDate.format("dddd, D MMMM")}
                    </Typography>
                  </Box>
                )}
              </Box>

              {/* Right: Date Picker */}
              <DatePicker
                label="Επιλογή Ημερομηνίας"
                value={selectedDate}
                onChange={(newValue) => setSelectedDate(newValue)}
                slotProps={{
                  textField: { size: "small", sx: { minWidth: 220 } },
                }}
              />
            </Stack>

            {/* LIST */}
            <Stack spacing={3} sx={{ width: "100%" }}>
              {dailyAppointments.length === 0 ? (
                <Box sx={{ py: 5, textAlign: "center", width: "100%" }}>
                  <Typography variant="h6" color="text.secondary">
                    Κανένα ραντεβού για {selectedDate.format("DD/MM/YYYY")}
                  </Typography>
                  <Typography variant="body2" color="text.disabled">
                    Επιλέξτε άλλη ημερομηνία από το ημερολόγιο.
                  </Typography>
                </Box>
              ) : (
                dailyAppointments.map((app) => (
                  <Card
                    key={app.id}
                    variant="outlined"
                    sx={{
                      p: 3,
                      width: "100%", // FORCE FULL WIDTH
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: { xs: "column", md: "row" },
                      justifyContent: "space-between",
                      alignItems: { xs: "flex-start", md: "center" },
                      gap: 2,
                      borderLeft:
                        app.status === "confirmed"
                          ? "6px solid #2e7d32"
                          : app.status === "cancelled"
                          ? "6px solid #d32f2f"
                          : "6px solid #ed6c02",
                    }}
                  >
                    {/* LEFT SECTION: Time & Info */}
                    <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          minWidth: 80,
                          p: 1,
                          bgcolor: "#f5f5f5",
                          borderRadius: 2,
                        }}
                      >
                        <AccessTimeIcon color="action" />
                        <Typography variant="h5" fontWeight="bold">
                          {app.time}
                        </Typography>
                      </Box>

                      <Box>
                        <Typography variant="h6" fontWeight="bold">
                          {app.ownerName}
                        </Typography>
                        <Stack
                          direction="row"
                          spacing={2}
                          sx={{ mt: 0.5, mb: 1 }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 0.5,
                            }}
                          >
                            <PetsIcon fontSize="small" color="action" />
                            <Typography variant="body2">
                              {app.petName} ({app.petType})
                            </Typography>
                          </Box>
                        </Stack>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontStyle: "italic" }}
                        >
                          Αιτία: {app.reason}
                        </Typography>
                      </Box>
                    </Box>

                    {/* RIGHT SECTION: Status & Actions */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: { xs: "flex-start", md: "flex-end" },
                        gap: 2,
                      }}
                    >
                      {app.status === "pending" && (
                        <Chip label="Εκκρεμεί" color="warning" size="small" />
                      )}
                      {app.status === "confirmed" && (
                        <Chip
                          label="Επιβεβαιωμένο"
                          color="success"
                          size="small"
                        />
                      )}
                      {app.status === "cancelled" && (
                        <Chip label="Ακυρωμένο" color="error" size="small" />
                      )}

                      <Stack direction="row" spacing={2}>
                        {app.status === "pending" && (
                          <>
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              startIcon={<CheckCircleIcon />}
                              onClick={() => handleAccept(app.id)}
                            >
                              Αποδοχή
                            </Button>
                            <Button
                              variant="outlined"
                              color="error"
                              size="small"
                              onClick={() => handleCancelClick(app.id)}
                            >
                              Απόρριψη
                            </Button>
                          </>
                        )}

                        {app.status === "confirmed" && (
                          <Button
                            variant="outlined"
                            color="error"
                            size="small"
                            startIcon={<CancelIcon />}
                            onClick={() => handleCancelClick(app.id)}
                          >
                            Ακύρωση
                          </Button>
                        )}
                      </Stack>
                    </Box>
                  </Card>
                ))
              )}
            </Stack>
          </Paper>

          {/* DIALOGS */}
          <Dialog
            open={openCancelDialog}
            onClose={() => setOpenCancelDialog(false)}
          >
            <DialogTitle color="error">Ακύρωση Ραντεβού</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Είστε σίγουροι ότι θέλετε να ακυρώσετε αυτό το ραντεβού;
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenCancelDialog(false)}>Πίσω</Button>
              <Button color="error" variant="contained" onClick={confirmCancel}>
                Επιβεβαίωση
              </Button>
            </DialogActions>
          </Dialog>

          <Snackbar
            open={snackbarOpen}
            autoHideDuration={3000}
            onClose={() => setSnackbarOpen(false)}
            message={snackbarMessage}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert severity="success" variant="filled">
              {snackbarMessage}
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </LocalizationProvider>
  );
};

export default VetAppointments;
