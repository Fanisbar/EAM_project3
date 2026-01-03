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
  TextField,
  InputAdornment,
  Collapse,
  Rating,
  Card,
  Chip,
  Grid,
  Snackbar,
  Alert,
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

import Navigation from "../../components/Navigation";

dayjs.locale("el");

// --- MOCK DATA ---
const initialUpcomingData = [
  {
    id: 1,
    dateObj: dayjs("2026-01-02"),
    time: "11:00",
    vetName: "Δρ. Νίκος Γαλανός",
    specialty: "Παθολόγος",
    clinicAddress: "Λεωφ. Ιωνίας 5, Περιστέρι 14231",
    phone: "+30 2105710000",
    status: "confirmed",
  },
  {
    id: 2,
    dateObj: dayjs("2026-01-05"),
    time: "12:00",
    vetName: "Δρ. Μαρία Παπαδάκη",
    specialty: "Οφθαλμίατρος",
    clinicAddress: "Εγνατία 55, Αθήνα",
    phone: "+30 2101234567",
    status: "pending",
  },
  {
    id: 3,
    dateObj: dayjs("2026-01-02"),
    time: "17:30",
    vetName: "Δρ. Κώστας Ρήγος",
    specialty: "Χειρουργός",
    clinicAddress: "Πατησίων 100, Αθήνα",
    phone: "+30 2108888888",
    status: "confirmed",
  },
];

const initialHistoryData = [
  {
    id: 101,
    dateObj: dayjs("2025-12-10"),
    time: "11:00",
    vetName: "Δρ. Νίκος Γαλανός",
    specialty: "Παθολόγος",
    clinicAddress: "Λεωφ. Ιωνίας 5, Περιστέρι",
    phone: "+30 2105710000",
    status: "completed",
    hasReview: false,
    reviewText: "",
    rating: 0,
  },
  {
    id: 102,
    dateObj: dayjs("2025-11-15"),
    time: "12:00",
    vetName: "Δρ. Ελένη Δημητρίου",
    specialty: "Χειρουργός",
    clinicAddress: "Εγνατία 55, Αθήνα",
    phone: "+30 2101234567",
    status: "completed",
    hasReview: true,
    reviewText: "Πολύ καλή εμπειρία!",
    rating: 5,
  },
];

const OwnerAppointments = () => {
  const [viewMode, setViewMode] = useState("upcoming"); // 'upcoming' | 'history'
  const [selectedDate, setSelectedDate] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [expandedId, setExpandedId] = useState(null);
  const [reviewOpenId, setReviewOpenId] = useState(null);

  const [upcomingList, setUpcomingList] = useState(initialUpcomingData);
  const [historyList, setHistoryList] = useState(initialHistoryData);

  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");

  // --- HANDLERS ---
  const handleReviewSubmit = (id, rating, text) => {
    setHistoryList(
      historyList.map((app) =>
        app.id === id
          ? { ...app, hasReview: true, rating, reviewText: text }
          : app
      )
    );
    setReviewOpenId(null);
    setSnackbarMsg("Η αξιολόγηση υποβλήθηκε επιτυχώς!");
    setSnackbarOpen(true);
  };

  const handleCancelRequest = (id) => {
    setAppointmentToCancel(id);
    setOpenCancelDialog(true);
  };

  const handleConfirmCancel = () => {
    setUpcomingList(upcomingList.filter((a) => a.id !== appointmentToCancel));
    setOpenCancelDialog(false);
    setAppointmentToCancel(null);
    setSnackbarMsg("Το ραντεβού ακυρώθηκε.");
    setSnackbarOpen(true);
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleReview = (id) => {
    setReviewOpenId(reviewOpenId === id ? null : id);
  };

  // --- FILTER LOGIC ---
  const getDisplayedAppointments = () => {
    let list = viewMode === "history" ? historyList : upcomingList;

    if (selectedDate) {
      list = list.filter((app) => app.dateObj.isSame(selectedDate, "day"));
    }

    if (searchTerm) {
      list = list.filter((app) =>
        app.vetName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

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

        {/* FULL WIDTH CONTAINER */}
        <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
          {/* TITLE */}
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

          {/* MAIN PAPER */}
          <Paper sx={{ p: 3, width: "100%", boxSizing: "border-box" }}>
            {/* TOOLBAR */}
            <Stack
              direction={{ xs: "column", lg: "row" }}
              spacing={2}
              alignItems="center"
              justifyContent="space-between"
              sx={{ mb: 4 }}
            >
              {/* LEFT: Search */}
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
                    px: 4, // Αυξημένο πλάτος
                    py: 1, // Αυξημένο ύψος
                    fontSize: "1rem",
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
                    fontSize: "1rem",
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

            {/* LIST */}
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
                  {selectedDate && (
                    <Button
                      variant="text"
                      onClick={() => setSelectedDate(null)}
                    >
                      Καθαρισμός φίλτρων
                    </Button>
                  )}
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
                          : app.status === "pending"
                          ? "6px solid #ed6c02"
                          : "6px solid #9e9e9e",
                    }}
                  >
                    {/* MAIN ROW */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", md: "center" },
                        gap: 2,
                      }}
                    >
                      {/* LEFT: Time & Info */}
                      <Box
                        sx={{ display: "flex", gap: 3, alignItems: "center" }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            minWidth: 110, // Μεγαλύτερο πλάτος
                            p: 2, // Μεγαλύτερο padding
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
                            {app.dateObj.format("DD/MM")}{" "}
                          </Typography>
                        </Box>

                        {/* Vet Info */}
                        <Box>
                          <Typography variant="h5" fontWeight="bold">
                            {" "}
                            {app.vetName}
                          </Typography>
                          <Stack
                            direction="row"
                            spacing={1}
                            sx={{ mt: 1, mb: 0.5, alignItems: "center" }}
                          >
                            <MedicalServicesIcon
                              fontSize="small"
                              color="primary"
                            />
                            <Typography
                              variant="body1"
                              color="text.primary"
                              sx={{ fontSize: "1.1rem" }}
                            >
                              {app.specialty}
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
                              fontSize: "0.95rem",
                              "&:hover": {
                                bgcolor: "transparent",
                                textDecoration: "underline",
                              },
                            }}
                            disableRipple
                          >
                            {expandedId === app.id
                              ? "Απόκρυψη στοιχείων"
                              : "Προβολή ιατρείου"}
                          </Button>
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
                        {viewMode === "upcoming" ? (
                          app.status === "confirmed" ? (
                            <Chip label="Επιβεβαιωμένο" color="success" />
                          ) : (
                            <Chip label="Εκκρεμεί έγκριση" color="warning" />
                          )
                        ) : (
                          <Chip label="Ολοκληρωμένο" color="default" />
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

                          {viewMode === "history" && (
                            <Button
                              variant={app.hasReview ? "outlined" : "contained"}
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

                    {/* COLLAPSIBLE: Clinic Details */}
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

                    {/* COLLAPSIBLE: Review Form */}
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
                          value={app.rating || 0}
                          readOnly={app.hasReview}
                          size="large"
                          onChange={(e, val) =>
                            handleReviewSubmit(app.id, val, app.reviewText)
                          }
                        />
                        <TextField
                          fullWidth
                          multiline
                          rows={3}
                          placeholder="Γράψτε τα σχόλιά σας..."
                          value={app.reviewText}
                          onChange={(e) => {
                            const newList = historyList.map((a) =>
                              a.id === app.id
                                ? { ...a, reviewText: e.target.value }
                                : a
                            );
                            setHistoryList(newList);
                          }}
                          InputProps={{ readOnly: app.hasReview }}
                          sx={{ mt: 2, bgcolor: "white" }}
                        />
                        {!app.hasReview && (
                          <Button
                            variant="contained"
                            sx={{ mt: 2, px: 4, py: 1 }}
                            onClick={() =>
                              handleReviewSubmit(
                                app.id,
                                app.rating,
                                app.reviewText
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
          </Paper>

          {/* DIALOGS & SNACKBAR */}
          <Dialog
            open={openCancelDialog}
            onClose={() => setOpenCancelDialog(false)}
          >
            <DialogTitle color="error">Ακύρωση Ραντεβού</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Είστε σίγουροι ότι θέλετε να ακυρώσετε το ραντεβού;
              </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setOpenCancelDialog(false)} sx={{ px: 2 }}>
                Πίσω
              </Button>
              <Button
                onClick={handleConfirmCancel}
                color="error"
                variant="contained"
                sx={{ px: 2 }}
              >
                Ναι, Ακύρωση
              </Button>
            </DialogActions>
          </Dialog>

          <Snackbar
            open={snackbarOpen}
            autoHideDuration={3000}
            onClose={() => setSnackbarOpen(false)}
            message={snackbarMsg}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert severity="success" variant="filled">
              {snackbarMsg}
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </LocalizationProvider>
  );
};

export default OwnerAppointments;
