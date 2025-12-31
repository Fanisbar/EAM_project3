import React, { useState } from "react";
import {
  Container,
  Grid,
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
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";
import "dayjs/locale/el";
import EventIcon from "@mui/icons-material/Event";
import SearchIcon from "@mui/icons-material/Search";
import PlaceIcon from "@mui/icons-material/Place";
import PhoneIcon from "@mui/icons-material/Phone";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Navigation from "../../components/Navigation";
import AppointmentCard from "../../components/common/AppointmentCard";

dayjs.locale("el");

// Σήμερα: 31 Δεκεμβρίου 2025
const TODAY = dayjs("2025-12-31");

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
    status: "completed",
    hasReview: true,
    reviewText: "Πολύ καλή εμπειρία!",
    rating: 5,
  },
];

const OwnerAppointments = () => {
  const [viewMode, setViewMode] = useState("upcoming");
  const [selectedDate, setSelectedDate] = useState(null); // null = Προβολή όλων
  const [expandedId, setExpandedId] = useState(null);
  const [reviewOpenId, setReviewOpenId] = useState(null);
  const [upcomingList, setUpcomingList] = useState(initialUpcomingData);
  const [historyList, setHistoryList] = useState(initialHistoryData);
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);

  const breadcrumbs = [
    { label: "Αρχική", path: "/" },
    { label: "Ιδιοκτήτης", path: "/owner" },
    { label: "Τα Ραντεβού σας", path: null },
  ];

  const handleReviewSubmit = (id, rating, text) => {
    setHistoryList(
      historyList.map((app) =>
        app.id === id
          ? { ...app, hasReview: true, rating, reviewText: text }
          : app
      )
    );
    setReviewOpenId(null);
  };

  const getDisplayedAppointments = () => {
    let list = viewMode === "history" ? historyList : upcomingList;
    if (selectedDate) {
      return list.filter((app) => app.dateObj.isSame(selectedDate, "day"));
    }
    return list;
  };

  const displayedAppointments = getDisplayedAppointments();

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="el">
      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/owner"
          crumbs={breadcrumbs}
        />

        <Grid container spacing={3} alignItems="center" sx={{ mb: 4 }}>
          <Grid item xs={12} md={5}>
            <TextField
              placeholder="Αναζήτηση γιατρού..."
              variant="outlined"
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  bgcolor: "#fff",
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid
            item
            xs={12}
            md={7}
            sx={{ display: "flex", justifyContent: "flex-end" }}
          >
            <Stack
              direction="row"
              spacing={1}
              sx={{ bgcolor: "#e0e0e0", borderRadius: 3, p: 0.8 }}
            >
              <Button
                variant={viewMode === "upcoming" ? "contained" : "text"}
                onClick={() => {
                  setViewMode("upcoming");
                  setSelectedDate(null);
                }}
                disableElevation
                sx={{
                  bgcolor: viewMode === "upcoming" ? "#1e2b5d" : "transparent",
                  color: viewMode === "upcoming" ? "#fff" : "#444",
                  borderRadius: 2,
                  fontWeight: "bold",
                  px: 3,
                }}
              >
                Επόμενα ραντεβού
              </Button>
              <Button
                variant={viewMode === "history" ? "contained" : "text"}
                onClick={() => {
                  setViewMode("history");
                  setSelectedDate(null);
                }}
                disableElevation
                sx={{
                  bgcolor: viewMode === "history" ? "#1e2b5d" : "transparent",
                  color: viewMode === "history" ? "#fff" : "#444",
                  borderRadius: 2,
                  fontWeight: "bold",
                  px: 3,
                }}
              >
                Ιστορικό
              </Button>
            </Stack>
          </Grid>
        </Grid>

        <Box
          sx={{
            mb: 4,
            bgcolor: "#1e2b5d",
            p: 3,
            borderRadius: 2,
            color: "white",
          }}
        >
          <Typography variant="h5" fontWeight="bold">
            {viewMode === "upcoming"
              ? "Προγραμματισμένα Ραντεβού"
              : "Ιστορικό Επισκέψεων"}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 0.5, opacity: 0.9 }}>
            {selectedDate
              ? selectedDate.format("dddd, D MMMM YYYY")
              : "Προβολή όλων των ραντεβού"}
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="flex-start">
          <Grid item xs={12} md={8}>
            {/* Κουμπί επαναφοράς αν υπάρχει φίλτρο */}
            {selectedDate && (
              <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setSelectedDate(null)}
                >
                  Εμφάνιση Όλων
                </Button>
              </Box>
            )}

            <Stack spacing={3}>
              {displayedAppointments.length > 0 ? (
                displayedAppointments.map((app) => (
                  <AppointmentCard
                    key={app.id}
                    time={app.time}
                    status={app.status}
                    title={app.vetName}
                    subtitle={
                      <Box>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          sx={{ fontWeight: 500 }}
                        >
                          {app.specialty}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.primary"
                          sx={{ mt: 0.5 }}
                        >
                          {app.dateObj.format("dddd, D MMMM YYYY")}
                        </Typography>
                      </Box>
                    }
                    details="" // Κενό για να μην πιάνει χώρο αν δεν χρειάζεται
                    actions={
                      <Stack spacing={1} sx={{ width: "100%" }}>
                        {viewMode === "upcoming" ? (
                          <Button
                            variant="contained"
                            color="error"
                            onClick={() => {
                              setAppointmentToCancel(app.id);
                              setOpenCancelDialog(true);
                            }}
                            fullWidth
                            sx={{ py: 1, fontWeight: "bold" }}
                          >
                            Ακύρωση
                          </Button>
                        ) : (
                          <Button
                            variant="contained"
                            fullWidth
                            sx={{
                              py: 1,
                              bgcolor: "#1e2b5d",
                              fontWeight: "bold",
                            }}
                            onClick={() =>
                              setReviewOpenId(
                                reviewOpenId === app.id ? null : app.id
                              )
                            }
                          >
                            {app.hasReview ? "Προβολή Κριτικής" : "Αξιολόγηση"}
                          </Button>
                        )}

                        <Button
                          variant="outlined"
                          endIcon={
                            expandedId === app.id ? (
                              <ExpandLessIcon />
                            ) : (
                              <ExpandMoreIcon />
                            )
                          }
                          onClick={() =>
                            setExpandedId(expandedId === app.id ? null : app.id)
                          }
                          sx={{
                            textTransform: "none",
                            color: "text.secondary",
                            borderColor: "#ccc",
                          }}
                          fullWidth
                        >
                          {expandedId === app.id ? "Απόκρυψη" : "Περισσότερα"}
                        </Button>
                      </Stack>
                    }
                  >
                    {/* Λεπτομέρειες Ιατρείου */}
                    <Collapse
                      in={expandedId === app.id}
                      timeout="auto"
                      unmountOnExit
                    >
                      <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid #eee" }}>
                        <Stack spacing={1.5}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <PlaceIcon
                              fontSize="small"
                              sx={{ color: "#1e2b5d" }}
                            />
                            <Typography variant="body2">
                              {app.clinicAddress}
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <PhoneIcon
                              fontSize="small"
                              sx={{ color: "#1e2b5d" }}
                            />
                            <Typography variant="body2">
                              Τηλέφωνο: <strong>{app.phone}</strong>
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    </Collapse>

                    {/* Φόρμα Αξιολόγησης */}
                    <Collapse
                      in={reviewOpenId === app.id}
                      timeout="auto"
                      unmountOnExit
                    >
                      <Box
                        sx={{
                          mt: 2,
                          pt: 2,
                          borderTop: "1px solid #eee",
                          bgcolor: "#f9f9f9",
                          p: 2,
                          borderRadius: 2,
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          fontWeight="bold"
                          sx={{ mb: 1 }}
                        >
                          Η βαθμολογία σας:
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
                          rows={2}
                          placeholder="Πώς ήταν η εμπειρία σας;"
                          value={app.reviewText}
                          onChange={(e) =>
                            handleReviewSubmit(
                              app.id,
                              app.rating,
                              e.target.value
                            )
                          }
                          InputProps={{ readOnly: app.hasReview }}
                          sx={{ mt: 1, bgcolor: "#fff" }}
                        />
                        {!app.hasReview && (
                          <Button
                            variant="contained"
                            color="primary"
                            sx={{ mt: 2 }}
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
                  </AppointmentCard>
                ))
              ) : (
                <Paper
                  sx={{
                    p: 8,
                    textAlign: "center",
                    bgcolor: "#f5f5f5",
                    borderRadius: 4,
                    border: "2px dashed #ddd",
                  }}
                >
                  <Typography variant="h6" color="text.secondary">
                    Δεν βρέθηκαν ραντεβού για τα κριτήρια αναζήτησης.
                  </Typography>
                </Paper>
              )}
            </Stack>
          </Grid>

          <Grid item xs={12} md={4} sx={{ position: "sticky", top: 20 }}>
            <Paper
              elevation={4}
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                mb: 4,
                border: "1px solid #eee",
              }}
            >
              <Box
                sx={{
                  bgcolor: "#1e2b5d",
                  p: 2,
                  textAlign: "center",
                  color: "#fff",
                }}
              >
                <Typography variant="h6" fontWeight="bold">
                  Ημερολόγιο
                </Typography>
              </Box>
              <Box sx={{ p: 1 }}>
                <DateCalendar
                  value={selectedDate}
                  onChange={(val) => setSelectedDate(val)}
                  sx={{
                    width: "100%",
                    "& .MuiPickersDay-root.Mui-selected": {
                      bgcolor: "#3bb54a !important",
                    },
                    "& .MuiPickersDay-today": {
                      border: "2px solid #1e2b5d !important",
                    },
                  }}
                />
              </Box>
            </Paper>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: "#e3f2fd",
                border: "1px solid #bbdefb",
                borderRadius: 3,
              }}
            >
              <Typography
                variant="subtitle1"
                fontWeight="bold"
                color="primary.main"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <EventIcon /> Υπενθύμιση
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, color: "#0d47a1" }}>
                Μην ξεχάσετε το βιβλιάριο υγείας του κατοικιδίου σας!
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Dialog
          open={openCancelDialog}
          onClose={() => setOpenCancelDialog(false)}
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          <DialogTitle sx={{ fontWeight: "bold" }}>
            Ακύρωση Ραντεβού
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              Είστε σίγουροι ότι θέλετε να ακυρώσετε το ραντεβού;
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpenCancelDialog(false)}>
              Επιστροφή
            </Button>
            <Button
              onClick={() => {
                setUpcomingList(
                  upcomingList.filter((a) => a.id !== appointmentToCancel)
                );
                setOpenCancelDialog(false);
              }}
              color="error"
              variant="contained"
            >
              Ναι, Ακύρωση
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </LocalizationProvider>
  );
};

export default OwnerAppointments;
