import React, { useState, useEffect, useMemo, useCallback } from "react";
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
  Snackbar,
  Alert,
  CircularProgress,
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
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import ListAltIcon from "@mui/icons-material/ListAlt";

import Navigation from "../../components/Navigation";

dayjs.locale("el");

const VetAppointments = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [viewAll, setViewAll] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const user = useMemo(() => JSON.parse(localStorage.getItem("user")), []);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:5000/appointments?vetId=${user.id}`
        );
        const data = await res.json();

        const enriched = await Promise.all(
          data.map(async (app) => {
            let ownerName = "Επισκέπτης";
            let ownerPhone = "-";
            let ownerEmail = "-";

            let petName = "Άγνωστο";
            let petType = "";

            if (app.ownerId) {
              try {
                const ownerRes = await fetch(
                  `http://localhost:5000/users/${app.ownerId}`
                );
                if (ownerRes.ok) {
                  const owner = await ownerRes.json();
                  ownerName = `${owner.firstName} ${owner.lastName}`;
                  ownerPhone = owner.phone || owner.personalPhone || "-";
                  ownerEmail = owner.email || "-";
                }
              } catch (e) {
                console.error(e);
              }
            } else if (app.guestDetails) {
              ownerName = `${app.guestDetails.fullName} (Guest)`;
              ownerPhone = app.guestDetails.phone || "-";
              ownerEmail = app.guestDetails.email || "-";
            }

            if (app.petId) {
              try {
                const petRes = await fetch(
                  `http://localhost:5000/pets/${app.petId}`
                );
                if (petRes.ok) {
                  const pet = await petRes.json();
                  petName = pet.name;
                  petType = pet.type;
                }
              } catch (e) {
                console.error(e);
              }
            } else if (app.guestPetDetails) {
              petName = app.guestPetDetails.name;
              petType = app.guestPetDetails.type;
            }

            return {
              ...app,
              dateObj: dayjs(app.date),
              ownerName,
              ownerPhone,
              ownerEmail,
              petName,
              petType,
              reason: app.type || app.reason || "Επίσκεψη",
            };
          })
        );

        setAppointments(enriched);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const displayedAppointments = useMemo(() => {
    let filtered = appointments;

    if (!viewAll && selectedDate) {
      filtered = filtered.filter((app) =>
        app.dateObj.isSame(selectedDate, "day")
      );
    } else {
      filtered = filtered.filter(
        (app) =>
          app.dateObj.isSame(dayjs(), "day") ||
          app.dateObj.isAfter(dayjs(), "day")
      );
    }

    return filtered.sort((a, b) => {
      const dateA = dayjs(`${a.date}T${a.time}`);
      const dateB = dayjs(`${b.date}T${b.time}`);
      return dateA.diff(dateB);
    });
  }, [appointments, selectedDate, viewAll]);

  const updateStatus = useCallback(async (id, newStatus) => {
    try {
      await fetch(`http://localhost:5000/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      setAppointments((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
      );

      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }, []);

  const handleAccept = useCallback(
    async (id) => {
      const success = await updateStatus(id, "confirmed");
      if (success) {
        setSnackbarMessage("Το ραντεβού επιβεβαιώθηκε.");
        setSnackbarOpen(true);
      }
    },
    [updateStatus]
  );

  const handleCancelClick = useCallback((id) => {
    setSelectedAppId(id);
    setOpenCancelDialog(true);
  }, []);

  const confirmCancel = useCallback(async () => {
    const success = await updateStatus(selectedAppId, "cancelled");
    if (success) {
      setSnackbarMessage("Το ραντεβού ακυρώθηκε/απορρίφθηκε.");
      setSnackbarOpen(true);
    }
    setOpenCancelDialog(false);
    setSelectedAppId(null);
  }, [selectedAppId, updateStatus]);

  const handleDateChange = useCallback((newValue) => {
    setSelectedDate(newValue);
    setViewAll(false);
  }, []);

  const handleViewAll = useCallback(() => {
    setViewAll(true);
    setSelectedDate(dayjs());
  }, []);

  if (!user) {
    return (
      <Box p={3}>
        <Typography>Παρακαλώ συνδεθείτε.</Typography>
      </Box>
    );
  }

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
          <Typography variant="h2" sx={{ mb: 1 }}>
            Προγραμματισμένα Ραντεβού
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Διαχείριση του προγράμματος
          </Typography>

          <Paper sx={{ p: 3, width: "100%", boxSizing: "border-box" }}>
            <Stack
              direction={{ xs: "column", lg: "row" }}
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
              sx={{ mb: 4, width: "100%" }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  width: "100%",
                  flexWrap: "wrap",
                }}
              >
                <Typography variant="h6" color="text.secondary">
                  Σύνολο: {displayedAppointments.length}
                </Typography>
                <Box
                  sx={{ bgcolor: "#e3f2fd", px: 2, py: 0.5, borderRadius: 2 }}
                >
                  <Typography fontWeight="bold" variant="body1" color="primary">
                    {viewAll
                      ? "Όλα τα Προσεχή Ραντεβού"
                      : selectedDate.format("dddd, D MMMM")}
                  </Typography>
                </Box>
              </Box>

              <Stack
                direction="row"
                spacing={2}
                sx={{ width: { xs: "100%", lg: "auto" } }}
              >
                <Button
                  variant={viewAll ? "contained" : "outlined"}
                  onClick={handleViewAll}
                  startIcon={<ListAltIcon />}
                  sx={{ whiteSpace: "nowrap", minWidth: 160 }}
                >
                  Προβολή Όλων
                </Button>
                <DatePicker
                  label="Φίλτρο Ημερομηνίας"
                  value={selectedDate}
                  onChange={handleDateChange}
                  slotProps={{ textField: { sx: { minWidth: 220 } } }}
                />
              </Stack>
            </Stack>

            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <CircularProgress />
              </Box>
            ) : (
              <Stack spacing={3} sx={{ width: "100%" }}>
                {displayedAppointments.length === 0 ? (
                  <Box
                    sx={{
                      py: 6,
                      textAlign: "center",
                      width: "100%",
                      bgcolor: "#fafafa",
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="h6" color="text.secondary">
                      Κανένα ραντεβού{" "}
                      {viewAll
                        ? "προσεχώς"
                        : `για ${selectedDate.format("DD/MM/YYYY")}`}
                    </Typography>
                  </Box>
                ) : (
                  displayedAppointments.map((app) => (
                    <Card
                      key={app.id}
                      variant="outlined"
                      sx={{
                        p: 3,
                        width: "100%",
                        boxSizing: "border-box",
                        borderLeft:
                          app.status === "confirmed"
                            ? "6px solid #2e7d32"
                            : app.status === "cancelled"
                            ? "6px solid #d32f2f"
                            : "6px solid #ed6c02",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: { xs: "column", md: "row" },
                          justifyContent: "space-between",
                          alignItems: { xs: "flex-start", md: "center" },
                          gap: 2,
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: 3,
                            alignItems: "flex-start",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              minWidth: 110,
                              p: 2,
                              bgcolor: "#f0f4f8",
                              borderRadius: 2,
                            }}
                          >
                            <AccessTimeIcon color="action" />
                            <Typography
                              variant="h5"
                              fontWeight="900"
                              sx={{ my: 0.5 }}
                            >
                              {app.time}
                            </Typography>
                            {viewAll && (
                              <Typography
                                variant="caption"
                                color="primary"
                                fontWeight="bold"
                              >
                                {app.dateObj.format("DD/MM")}
                              </Typography>
                            )}
                          </Box>

                          <Box>
                            <Typography variant="h5" fontWeight="bold">
                              {app.ownerName}
                            </Typography>

                            <Stack spacing={0.5} sx={{ mt: 1, mb: 1 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                  color: "text.secondary",
                                }}
                              >
                                <PhoneIcon fontSize="small" />
                                <Typography variant="body2">
                                  {app.ownerPhone}
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                  color: "text.secondary",
                                }}
                              >
                                <EmailIcon fontSize="small" />
                                <Typography variant="body2">
                                  {app.ownerEmail}
                                </Typography>
                              </Box>
                            </Stack>

                            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 0.5,
                                }}
                              >
                                <PetsIcon color="primary" fontSize="small" />
                                <Typography
                                  variant="body1"
                                  sx={{ fontWeight: 500 }}
                                >
                                  {app.petName} ({app.petType})
                                </Typography>
                              </Box>
                            </Stack>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ fontStyle: "italic", mt: 0.5 }}
                            >
                              Αιτία: {app.reason}
                            </Typography>
                          </Box>
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: { xs: "flex-start", md: "flex-end" },
                            gap: 2,
                          }}
                        >
                          {app.status === "pending" && (
                            <Chip label="Εκκρεμεί Έγκριση" color="warning" />
                          )}
                          {app.status === "confirmed" && (
                            <Chip label="Επιβεβαιωμένο" color="success" />
                          )}
                          {app.status === "cancelled" && (
                            <Chip label="Ακυρωμένο" color="error" />
                          )}

                          <Stack direction="row" spacing={2}>
                            {app.status === "pending" && (
                              <>
                                <Button
                                  variant="contained"
                                  color="success"
                                  sx={{ px: 3, py: 1 }}
                                  startIcon={<CheckCircleIcon />}
                                  onClick={() => handleAccept(app.id)}
                                >
                                  Αποδοχή
                                </Button>
                                <Button
                                  variant="outlined"
                                  color="error"
                                  sx={{ px: 3, py: 1 }}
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
                                startIcon={<CancelIcon />}
                                sx={{ px: 3, py: 1 }}
                                onClick={() => handleCancelClick(app.id)}
                              >
                                Ακύρωση
                              </Button>
                            )}
                          </Stack>
                        </Box>
                      </Box>
                    </Card>
                  ))
                )}
              </Stack>
            )}
          </Paper>

          <Dialog
            open={openCancelDialog}
            onClose={() => setOpenCancelDialog(false)}
          >
            <DialogTitle color="error">Ακύρωση Ραντεβού</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Είστε σίγουροι ότι θέλετε να ακυρώσετε/απορρίψετε αυτό το
                ραντεβού;
              </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setOpenCancelDialog(false)} sx={{ px: 2 }}>
                Πίσω
              </Button>
              <Button
                color="error"
                variant="contained"
                onClick={confirmCancel}
                sx={{ px: 2 }}
              >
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
