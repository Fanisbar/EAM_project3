import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Button,
  Stack,
  Paper,
  Collapse,
  TextField,
  Rating,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import PlaceIcon from "@mui/icons-material/Place";
import PhoneIcon from "@mui/icons-material/Phone";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import SearchIcon from "@mui/icons-material/Search";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";
import "dayjs/locale/el";

import Navigation from "../../components/Navigation";

dayjs.locale("el");

const initialUpcomingData = [
  {
    id: 1,
    dateObj: dayjs().date(2),
    time: "11:00 AM",
    vetName: "Δρ. Νίκος Γαλανός",
    specialty: "Παθολόγος",
    clinicAddress: "Λεωφ. Ιωνίας 5, Περιστέρι 14231",
    phone: "+30 2105710000",
    status: "confirmed",
  },
  {
    id: 2,
    dateObj: dayjs().date(3),
    time: "12:00 AM",
    vetName: "Δρ. Μαρία Παπαδάκη",
    specialty: "Οφθαλμίατρος",
    clinicAddress: "Εγνατία 55, Αθήνα",
    phone: "+30 2101234567",
    status: "pending",
  },
];

const initialHistoryData = [
  {
    id: 101,
    dateObj: dayjs().subtract(1, "month").date(10),
    time: "11:00 AM",
    vetName: "Δρ. Νίκος Γαλανός",
    specialty: "Παθολόγος",
    hasReview: false,
  },
  {
    id: 102,
    dateObj: dayjs().subtract(2, "month").date(15),
    time: "12:00 AM",
    vetName: "Δρ. Ελένη Δημητρίου",
    specialty: "Χειρουργός",
    hasReview: true,
  },
];

const OwnerAppointments = () => {
  const [viewMode, setViewMode] = useState("upcoming");
  const [expandedId, setExpandedId] = useState(null);
  const [upcomingList, setUpcomingList] = useState(initialUpcomingData);
  const [selectedDate, setSelectedDate] = useState(dayjs().date(2));
  const [openDialog, setOpenDialog] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);

  const breadcrumbs = [
    { label: "Αρχική", path: "/" },
    { label: "Ιδιοκτήτης", path: "/owner" },
    { label: "Τα Ραντεβού σας", path: null },
  ];

  const handleToggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
    setViewMode("upcoming");
  };

  const handleCancelClick = (id) => {
    setAppointmentToCancel(id);
    setOpenDialog(true);
  };

  const handleConfirmCancel = () => {
    const newList = upcomingList.filter(
      (app) => app.id !== appointmentToCancel
    );
    setUpcomingList(newList);
    setOpenDialog(false);
    setAppointmentToCancel(null);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setAppointmentToCancel(null);
  };

  const getFilteredAppointments = () => {
    if (viewMode === "history") {
      return initialHistoryData;
    }
    return upcomingList.filter((app) =>
      app.dateObj.isSame(selectedDate, "day")
    );
  };

  const displayedAppointments = getFilteredAppointments();

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="el">
      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/owner"
          crumbs={breadcrumbs}
        />

        {/* --- Header & Tabs --- */}
        <Grid container spacing={3} alignItems="center" sx={{ mb: 4 }}>
          <Grid item xs={12} md={5}>
            <TextField
              placeholder="Αναζήτηση ραντεβού..."
              variant="outlined"
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 5,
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
            sx={{
              display: "flex",
              justifyContent: { xs: "flex-start", md: "flex-end" },
            }}
          >
            <Stack
              direction="row"
              spacing={1}
              sx={{ bgcolor: "#e0e0e0", borderRadius: 3, p: 0.5 }}
            >
              <Button
                variant={viewMode === "upcoming" ? "contained" : "text"}
                onClick={() => setViewMode("upcoming")}
                disableElevation
                sx={{
                  bgcolor: viewMode === "upcoming" ? "#1e2b5d" : "transparent",
                  color: viewMode === "upcoming" ? "#fff" : "#444",
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: "bold",
                  px: 3,
                  "&:hover": {
                    bgcolor: viewMode === "upcoming" ? "#1e2b5d" : "#d5d5d5",
                  },
                }}
              >
                Επόμενα ραντεβού
              </Button>
              <Button
                variant={viewMode === "history" ? "contained" : "text"}
                onClick={() => setViewMode("history")}
                disableElevation
                sx={{
                  bgcolor: viewMode === "history" ? "#1e2b5d" : "transparent",
                  color: viewMode === "history" ? "#fff" : "#444",
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: "bold",
                  px: 3,
                  "&:hover": {
                    bgcolor: viewMode === "history" ? "#1e2b5d" : "#d5d5d5",
                  },
                }}
              >
                Προηγούμενα Ραντεβού
              </Button>
            </Stack>
          </Grid>
        </Grid>

        <Typography
          variant="h4"
          sx={{ fontWeight: "800", mb: 3, color: "#1e2b5d" }}
        >
          {viewMode === "upcoming"
            ? `Ραντεβού: ${selectedDate.format("dddd D MMMM YYYY")}`
            : "Ιστορικό Ραντεβού"}
        </Typography>

        <Grid container spacing={4} alignItems="flex-start">
          {/* ΑΡΙΣΤΕΡΑ: ΛΙΣΤΑ */}
          <Grid item xs={12} md={8}>
            <Stack spacing={3}>
              {displayedAppointments.length > 0 ? (
                displayedAppointments.map((app) => (
                  <Card
                    key={app.id}
                    elevation={3}
                    sx={{
                      bgcolor: "#fff",
                      borderLeft: `8px solid ${
                        viewMode === "upcoming" ? "#1e2b5d" : "#888"
                      }`,
                      borderRadius: 2,
                      minHeight: "220px",
                    }}
                  >
                    <Box
                      sx={{
                        p: 3,
                        display: "flex",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 2,
                      }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: "bold", color: "#666" }}
                        >
                          {app.dateObj.format("dddd D MMMM YYYY")}
                        </Typography>
                        <Typography
                          variant="h4"
                          sx={{ fontWeight: "900", my: 1, color: "#000" }}
                        >
                          {app.time}
                        </Typography>
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          color="primary.main"
                        >
                          {app.vetName}
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {app.specialty}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "flex-end",
                          gap: 1,
                        }}
                      >
                        {viewMode === "upcoming" ? (
                          <Button
                            variant="contained"
                            color="error"
                            onClick={() => handleCancelClick(app.id)}
                            sx={{
                              textTransform: "none",
                              px: 4,
                              fontWeight: "bold",
                              borderRadius: 2,
                            }}
                          >
                            Ακύρωση
                          </Button>
                        ) : (
                          <Button
                            variant="contained"
                            onClick={() => handleToggleExpand(app.id)}
                            sx={{
                              bgcolor: "#1e2b5d",
                              textTransform: "none",
                              px: 3,
                              borderRadius: 2,
                            }}
                          >
                            {app.hasReview
                              ? "Προβολή αξιολόγησης"
                              : "Αξιολόγηση"}
                          </Button>
                        )}
                        <Button
                          endIcon={
                            expandedId === app.id ? (
                              <ExpandLessIcon />
                            ) : (
                              <ExpandMoreIcon />
                            )
                          }
                          onClick={() => handleToggleExpand(app.id)}
                          sx={{
                            color: "text.secondary",
                            textTransform: "none",
                            mt: 2,
                          }}
                        >
                          {expandedId === app.id
                            ? "Λιγότερα"
                            : "Περισσότερα..."}
                        </Button>
                      </Box>
                    </Box>

                    <Collapse
                      in={expandedId === app.id}
                      timeout="auto"
                      unmountOnExit
                    >
                      <Box
                        sx={{
                          px: 3,
                          pb: 3,
                          pt: 2,
                          borderTop: "1px solid #eee",
                          bgcolor: "#fafafa",
                        }}
                      >
                        {viewMode === "upcoming" ? (
                          <Stack spacing={1.5}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: "bold", color: "#1e2b5d" }}
                            >
                              Λεπτομέρειες Ιατρείου:
                            </Typography>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                              }}
                            >
                              <PlaceIcon color="action" />
                              <Typography variant="body1">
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
                              <PhoneIcon color="action" />
                              <Typography variant="body1">
                                Τηλέφωνο: <strong>{app.phone}</strong>
                              </Typography>
                            </Box>
                          </Stack>
                        ) : (
                          <Box>
                            <Typography
                              variant="subtitle1"
                              sx={{ mb: 1, fontWeight: "bold" }}
                            >
                              Η βαθμολογία σας:
                            </Typography>
                            <Rating
                              value={5}
                              readOnly={app.hasReview}
                              size="large"
                            />
                            <TextField
                              fullWidth
                              multiline
                              rows={3}
                              placeholder="Σχόλια..."
                              defaultValue={app.hasReview ? "Εξαιρετικός!" : ""}
                              InputProps={{ readOnly: app.hasReview }}
                              sx={{ mt: 2, bgcolor: "#fff" }}
                            />
                            {!app.hasReview && (
                              <Button variant="contained" sx={{ mt: 2 }}>
                                Υποβολή
                              </Button>
                            )}
                          </Box>
                        )}
                      </Box>
                    </Collapse>
                  </Card>
                ))
              ) : (
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    textAlign: "center",
                    bgcolor: "#f0f2f5",
                    borderRadius: 3,
                    border: "1px dashed #ccc",
                    minHeight: "150px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="h6" color="text.secondary">
                    Δεν υπάρχουν ραντεβού
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    {selectedDate.format("D MMMM YYYY")}
                  </Typography>
                </Paper>
              )}
            </Stack>
          </Grid>

          {/* ΔΕΞΙΑ: ΗΜΕΡΟΛΟΓΙΟ (Sticky) */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{ position: { md: "sticky" }, top: 20 }}
          >
            <Paper
              elevation={3}
              sx={{ borderRadius: 3, overflow: "hidden", mb: 4 }}
            >
              <Box sx={{ bgcolor: "#1e2b5d", p: 2, textAlign: "center" }}>
                <Typography
                  variant="h6"
                  sx={{ color: "#fff", fontWeight: "bold" }}
                >
                  Ημερολόγιο
                </Typography>
              </Box>
              <Box sx={{ p: 2 }}>
                <DateCalendar
                  value={selectedDate}
                  onChange={handleDateChange}
                  sx={{
                    width: "100%",

                    "& .MuiPickersDay-root": {
                      fontSize: "1.2rem",
                      fontWeight: 600,
                      width: "40px",
                      height: "40px",
                    },
                    "& .MuiDayCalendar-weekDayLabel": {
                      fontSize: "1rem",
                      fontWeight: "bold",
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
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  color: "#1565c0",
                  fontWeight: "bold",
                }}
              >
                <EventIcon /> Υπενθύμιση
              </Typography>
              <Typography
                variant="body1"
                sx={{ mt: 1.5, color: "#0d47a1", lineHeight: 1.5 }}
              >
                Μην ξεχάσετε το βιβλιάριο υγείας του κατοικιδίου σας στο επόμενο
                ραντεβού!
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          PaperProps={{ sx: { p: 1, borderRadius: 3 } }}
        >
          <DialogTitle
            sx={{ fontSize: "1.3rem", fontWeight: "bold", color: "#d32f2f" }}
          >
            {"⚠️ Ακύρωση Ραντεβού;"}
          </DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ fontSize: "1.1rem" }}>
              Είστε σίγουροι ότι θέλετε να ακυρώσετε το ραντεβού;
              <br />Η ενέργεια αυτή δεν μπορεί να αναιρεθεί.
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ p: 2, justifyContent: "space-between" }}>
            <Button
              onClick={handleCloseDialog}
              color="primary"
              variant="outlined"
            >
              ΟΧΙ, ΕΠΙΣΤΡΟΦΗ
            </Button>
            <Button
              onClick={handleConfirmCancel}
              color="error"
              variant="contained"
              autoFocus
            >
              ΝΑΙ, ΑΚΥΡΩΣΗ
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </LocalizationProvider>
  );
};

export default OwnerAppointments;
