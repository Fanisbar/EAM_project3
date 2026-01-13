import React, { useState, useEffect } from "react";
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
  TextField,
  InputAdornment,
  Collapse,
  Rating,
  Card,
  Chip,
  Grid,
  Snackbar,
  CircularProgress,
  Avatar,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import "dayjs/locale/el";

import SearchIcon from "@mui/icons-material/Search";
import PlaceIcon from "@mui/icons-material/Place";
import PhoneIcon from "@mui/icons-material/Phone";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import PetsIcon from "@mui/icons-material/Pets";

import Navigation from "../../components/Navigation";

dayjs.locale("el");

const OwnerAppointments = () => {
  const [viewMode, setViewMode] = useState("upcoming");
  const [selectedDate, setSelectedDate] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [expandedId, setExpandedId] = useState(null);
  const [reviewOpenId, setReviewOpenId] = useState(null);

  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchAppointments = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const resApps = await fetch(
        `http://localhost:5000/appointments?ownerId=${user.id}`
      );
      const appsData = await resApps.json();

      const resReviews = await fetch(
        `http://localhost:5000/reviews?ownerId=${user.id}`
      );
      const reviewsData = await resReviews.json();

      const resPets = await fetch(
        `http://localhost:5000/pets?ownerId=${user.id}`
      );
      const petsData = await resPets.json();

      const enrichedData = await Promise.all(
        appsData.map(async (app) => {
          // 1. VET INFO
          let vetName = "Άγνωστος Γιατρός";
          let clinicAddress = "-";
          let phone = "-";

          if (app.vetId) {
            try {
              const vetRes = await fetch(
                `http://localhost:5000/users/${app.vetId}`
              );
              const vetData = await vetRes.json();
              vetName = `${vetData.firstName} ${vetData.lastName}`;
              clinicAddress = vetData.clinicAddress || "Διεύθυνση Ιατρείου";
              phone = vetData.workPhone || vetData.personalPhone || "-";
            } catch (e) {
              console.error("Error fetching vet details", e);
            }
          }

          let petName = "Άγνωστο";
          let petType = "";

          if (app.petId) {
            const foundPet = petsData.find((p) => p.id === app.petId);
            if (foundPet) {
              petName = foundPet.name;
              petType = foundPet.type;
            }
          } else if (app.guestPetDetails) {
            petName = app.guestPetDetails.name;
            petType = app.guestPetDetails.type;
          }

          // 3. REVIEW STATUS
          const existingReview = reviewsData.find(
            (r) => r.appointmentId === app.id
          );

          return {
            ...app,
            dateObj: dayjs(app.date),
            vetName,
            clinicAddress,
            phone,
            petInfo: `${petName} (${petType || "?"})`,

            category: app.type || "Επίσκεψη",
            notes: app.reason || "",

            hasReview: !!existingReview,
            reviewRating: existingReview ? existingReview.rating : 0,
            reviewComment: existingReview ? existingReview.comment : "",
            reviewReply: existingReview ? existingReview.reply : "",
          };
        })
      );

      setAppointments(enrichedData);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // --- 2. HANDLERS ---
  const handleReviewSubmit = async (appId, rating, comment) => {
    const app = appointments.find((a) => a.id === appId);
    if (!app) return;

    const newReview = {
      appointmentId: appId,
      vetId: app.vetId,
      ownerId: user.id,
      rating: rating,
      comment: comment,
      date: new Date().toISOString().split("T")[0],
      reply: "",
    };

    try {
      const res = await fetch("http://localhost:5000/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReview),
      });

      if (res.ok) {
        setAppointments((prev) =>
          prev.map((a) =>
            a.id === appId
              ? {
                  ...a,
                  hasReview: true,
                  reviewRating: rating,
                  reviewComment: comment,
                }
              : a
          )
        );
        setSnackbarMsg("Η αξιολόγηση υποβλήθηκε επιτυχώς!");
        setSnackbarOpen(true);
        setReviewOpenId(null);
      }
    } catch (e) {
      console.error(e);
      setSnackbarMsg("Σφάλμα υποβολής.");
      setSnackbarOpen(true);
    }
  };

  const handleConfirmCancel = async () => {
    try {
      await fetch(`http://localhost:5000/appointments/${appointmentToCancel}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "cancelled" }),
      });

      setAppointments((prev) =>
        prev.map((app) =>
          app.id === appointmentToCancel ? { ...app, status: "cancelled" } : app
        )
      );

      setSnackbarMsg("Το ραντεβού ακυρώθηκε.");
      setSnackbarOpen(true);
    } catch (err) {
      console.error("Error cancelling appointment:", err);
    } finally {
      setOpenCancelDialog(false);
      setAppointmentToCancel(null);
    }
  };

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);
  const toggleReview = (id) => setReviewOpenId(reviewOpenId === id ? null : id);
  const handleCancelRequest = (id) => {
    setAppointmentToCancel(id);
    setOpenCancelDialog(true);
  };

  // --- FILTER LOGIC ---
  const getDisplayedAppointments = () => {
    let list = appointments;
    const today = dayjs().startOf("day");

    if (viewMode === "upcoming") {
      list = list.filter(
        (app) =>
          (app.status === "pending" || app.status === "confirmed") &&
          (app.dateObj.isSame(today) || app.dateObj.isAfter(today))
      );
    } else {
      list = list.filter(
        (app) =>
          app.status === "completed" ||
          app.status === "cancelled" ||
          app.dateObj.isBefore(today)
      );
    }

    if (selectedDate) {
      list = list.filter((app) => app.dateObj.isSame(selectedDate, "day"));
    }

    if (searchTerm) {
      list = list.filter((app) =>
        app.vetName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    list.sort((a, b) => {
      return viewMode === "upcoming"
        ? a.dateObj.diff(b.dateObj)
        : b.dateObj.diff(a.dateObj);
    });

    return list;
  };

  const displayedAppointments = getDisplayedAppointments();

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="el">
      <Box>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/owner"
          crumbs={[
            { label: "Αρχική", path: "/" },
            { label: "Ιδιοκτήτης", path: "/owner" },
            { label: "Τα Ραντεβού σας" },
          ]}
        />

        <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
          <Typography variant="h2" sx={{ mb: 1 }}>
            {viewMode === "upcoming"
              ? "Προγραμματισμένα Ραντεβού"
              : "Ιστορικό Επισκέψεων"}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {viewMode === "upcoming"
              ? "Δείτε και διαχειριστείτε τα επόμενα ραντεβού σας"
              : "Αρχείο ολοκληρωμένων επισκέψεων και αξιολογήσεις"}
          </Typography>

          <Paper sx={{ p: 3, width: "100%", boxSizing: "border-box" }}>
            <Stack
              direction={{ xs: "column", lg: "row" }}
              spacing={2}
              alignItems="center"
              justifyContent="space-between"
              sx={{ mb: 4 }}
            >
              <TextField
                placeholder="Αναζήτηση γιατρού..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 250 }}
              />
              <Stack
                direction="row"
                spacing={1}
                sx={{ bgcolor: "#f5f5f5", p: 0.8, borderRadius: 2 }}
              >
                <Button
                  variant={viewMode === "upcoming" ? "contained" : "text"}
                  onClick={() => {
                    setViewMode("upcoming");
                    setSelectedDate(null);
                  }}
                  sx={{
                    borderRadius: 1.5,
                    px: 4,
                    py: 1,
                    bgcolor:
                      viewMode === "upcoming" ? "#1e2b5d" : "transparent",
                  }}
                >
                  Επόμενα
                </Button>
                <Button
                  variant={viewMode === "history" ? "contained" : "text"}
                  onClick={() => {
                    setViewMode("history");
                    setSelectedDate(null);
                  }}
                  sx={{
                    borderRadius: 1.5,
                    px: 4,
                    py: 1,
                    bgcolor: viewMode === "history" ? "#1e2b5d" : "transparent",
                  }}
                >
                  Ιστορικό
                </Button>
              </Stack>
              <DatePicker
                label="Φίλτρο Ημερομηνίας"
                value={selectedDate}
                onChange={(newValue) => setSelectedDate(newValue)}
                slotProps={{
                  textField: { sx: { minWidth: 220 } },
                  actionBar: { actions: ["clear"] },
                }}
              />
            </Stack>

            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
                <CircularProgress />
              </Box>
            ) : (
              <Stack spacing={3}>
                {displayedAppointments.length === 0 ? (
                  <Box
                    sx={{
                      py: 6,
                      textAlign: "center",
                      bgcolor: "#fafafa",
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="h6" color="text.secondary">
                      Δεν βρέθηκαν ραντεβού.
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
                          app.status === "confirmed" ||
                          app.status === "completed"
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
                        {/* LEFT SECTION */}
                        <Box
                          sx={{ display: "flex", gap: 3, alignItems: "center" }}
                        >
                          {/* DATE BOX */}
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
                            <Typography
                              variant="body1"
                              fontWeight="bold"
                              color="primary"
                            >
                              {app.dateObj.format("DD/MM")}
                            </Typography>
                          </Box>

                          {/* INFO BOX */}
                          <Box>
                            <Typography variant="h5" fontWeight="bold">
                              {app.vetName}
                            </Typography>

                            {/* Κατηγορία & Σημειώσεις */}
                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{ mt: 1, alignItems: "center" }}
                            >
                              <MedicalServicesIcon
                                fontSize="small"
                                color="primary"
                              />
                              <Typography variant="subtitle1" fontWeight="bold">
                                {app.category}
                              </Typography>
                            </Stack>

                            {/* Εμφάνιση Reason/Notes αν υπάρχουν */}
                            {app.notes && (
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ ml: 3.5, fontStyle: "italic" }}
                              >
                                "{app.notes}"
                              </Typography>
                            )}

                            {/* Pet Info */}
                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{ mt: 1, alignItems: "center" }}
                            >
                              <PetsIcon fontSize="small" color="action" />
                              <Typography variant="body2" fontWeight="500">
                                Ασθενής: {app.petInfo}
                              </Typography>
                            </Stack>

                            <Button
                              onClick={() => toggleExpand(app.id)}
                              endIcon={
                                expandedId === app.id ? (
                                  <ExpandLessIcon />
                                ) : (
                                  <ExpandMoreIcon />
                                )
                              }
                              sx={{
                                textTransform: "none",
                                color: "text.secondary",
                                p: 0,
                                minWidth: 0,
                                mt: 1,
                                ml: 3.5,
                              }}
                            >
                              {expandedId === app.id
                                ? "Απόκρυψη ιατρείου"
                                : "Προβολή ιατρείου"}
                            </Button>
                          </Box>
                        </Box>

                        {/* RIGHT SECTION (ACTIONS) */}
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: { xs: "flex-start", md: "flex-end" },
                            gap: 2,
                          }}
                        >
                          {viewMode === "upcoming" ? (
                            <Chip
                              label={
                                app.status === "confirmed"
                                  ? "Επιβεβαιωμένο"
                                  : "Εκκρεμεί"
                              }
                              color={
                                app.status === "confirmed"
                                  ? "success"
                                  : "warning"
                              }
                            />
                          ) : (
                            <Chip
                              label={
                                app.status === "cancelled"
                                  ? "Ακυρώθηκε"
                                  : "Ολοκληρωμένο"
                              }
                              color={
                                app.status === "cancelled" ? "error" : "default"
                              }
                            />
                          )}

                          <Stack direction="row" spacing={2}>
                            {viewMode === "upcoming" && (
                              <Button
                                variant="outlined"
                                color="error"
                                sx={{ px: 3, py: 1 }}
                                onClick={() => handleCancelRequest(app.id)}
                              >
                                Ακύρωση
                              </Button>
                            )}
                            {viewMode === "history" &&
                              app.status !== "cancelled" && (
                                <Button
                                  variant={
                                    app.hasReview ? "outlined" : "contained"
                                  }
                                  color="primary"
                                  sx={{ px: 3, py: 1 }}
                                  onClick={() => toggleReview(app.id)}
                                >
                                  {app.hasReview
                                    ? "Προβολή Αξιολόγησης"
                                    : "Αξιολόγηση"}
                                </Button>
                              )}
                          </Stack>
                        </Box>
                      </Box>

                      {/* EXPANDABLE DETAILS (CLINIC) */}
                      <Collapse
                        in={expandedId === app.id}
                        timeout="auto"
                        unmountOnExit
                      >
                        <Box
                          sx={{ mt: 3, pt: 2, borderTop: "1px dashed #e0e0e0" }}
                        >
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <PlaceIcon color="action" />
                                <Typography variant="body1">
                                  {app.clinicAddress}
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <PhoneIcon color="action" />
                                <Typography variant="body1">
                                  <strong>{app.phone}</strong>
                                </Typography>
                              </Box>
                            </Grid>
                          </Grid>
                        </Box>
                      </Collapse>

                      {/* REVIEW SECTION */}
                      <Collapse
                        in={reviewOpenId === app.id}
                        timeout="auto"
                        unmountOnExit
                      >
                        <Box
                          sx={{
                            mt: 3,
                            pt: 2,
                            borderTop: "1px solid #e0e0e0",
                            bgcolor: "#f9f9f9",
                            p: 3,
                            borderRadius: 2,
                          }}
                        >
                          <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                            gutterBottom
                          >
                            {app.hasReview
                              ? "Η αξιολόγησή σας"
                              : "Αξιολογήστε την επίσκεψη"}
                          </Typography>
                          <Rating
                            value={app.hasReview ? (app.reviewRating || 0) : (app.tempRating || 0)}
                            readOnly={app.hasReview}
                            size="large"
                            onChange={(e, val) => {
                              const updated = appointments.map((x) =>
                                x.id === app.id ? { ...x, tempRating: val } : x
                              );
                              setAppointments(updated);
                            }}
                          />
                          <TextField
                            fullWidth
                            multiline
                            rows={3}
                            placeholder="Γράψτε τα σχόλιά σας..."
                            value={
                              app.hasReview
                                ? app.reviewComment
                                : app.tempComment || ""
                            }
                            onChange={(e) => {
                              const updated = appointments.map((x) =>
                                x.id === app.id
                                  ? { ...x, tempComment: e.target.value }
                                  : x
                              );
                              setAppointments(updated);
                            }}
                            InputProps={{ readOnly: app.hasReview }}
                            sx={{ mt: 2, bgcolor: "white" }}
                          />
                          {app.reviewReply && (
                            <Box
                              sx={{
                                mt: 2,
                                p: 2,
                                bgcolor: "#e3f2fd",
                                borderRadius: 2,
                                borderLeft: "4px solid #1976d2",
                              }}
                            >
                              <Typography
                                variant="caption"
                                fontWeight="bold"
                                color="primary"
                              >
                                ΑΠΑΝΤΗΣΗ ΙΑΤΡΟΥ:
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontStyle: "italic" }}
                              >
                                "{app.reviewReply}"
                              </Typography>
                            </Box>
                          )}
                          {!app.hasReview && (
                            <Button
                              variant="contained"
                              sx={{ mt: 2, px: 4, py: 1 }}
                              onClick={() =>
                                handleReviewSubmit(
                                  app.id,
                                  app.tempRating,
                                  app.tempComment
                                )
                              }
                            >
                              Υποβολή
                            </Button>
                          )}
                        </Box>
                      </Collapse>
                    </Card>
                  ))
                )}
              </Stack>
            )}
          </Paper>

          {/* Cancel Dialog */}
          <Dialog
            open={openCancelDialog}
            onClose={() => setOpenCancelDialog(false)}
          >
            <DialogTitle color="error">Ακύρωση Ραντεβού</DialogTitle>
            <DialogContent>
              <DialogContentText>Είστε σίγουροι;</DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenCancelDialog(false)}>Πίσω</Button>
              <Button onClick={handleConfirmCancel} color="error">
                Ναι
              </Button>
            </DialogActions>
          </Dialog>

          <Snackbar
            open={snackbarOpen}
            autoHideDuration={3000}
            onClose={() => setSnackbarOpen(false)}
            message={snackbarMsg}
          />
        </Container>
      </Box>
    </LocalizationProvider>
  );
};

export default OwnerAppointments;
