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
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";
import "dayjs/locale/el";
import EventIcon from "@mui/icons-material/Event";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import Navigation from "../../components/Navigation";
import AppointmentCard from "../../components/common/AppointmentCard";

dayjs.locale("el");

// --- MOCK DATA ---
const initialAppointments = [
  {
    id: 1,
    time: "09:00",
    ownerName: "Λουκάς Παύλου",
    petName: "Μάξιμος",
    petType: "Σκύλος",
    reason: "Ετήσιος Εμβολιασμός",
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
    reason: "Τραυματισμός στο πόδι",
    dateObj: dayjs().add(1, "day"),
    status: "pending",
  },
];

const VetAppointments = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [appointments, setAppointments] = useState(initialAppointments);
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);

  const breadcrumbs = [
    { label: "Αρχική", path: "/vet" },
    { label: "Διαχείριση", path: null },
    { label: "Προγραμματισμένα Ραντεβού", path: null },
  ];

  const dailyAppointments = appointments.filter((app) =>
    app.dateObj.isSame(selectedDate, "day")
  );

  const handleAccept = (id) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: "confirmed" } : app))
    );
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
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="el">
      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/vet"
          crumbs={breadcrumbs}
        />

        <Box
          sx={{
            mb: 4,
            bgcolor: "#1e2b5d",
            p: 4,
            borderRadius: 2,
            color: "white",
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Προγραμματισμένα Ραντεβού
          </Typography>
          <Typography variant="h6" sx={{ mt: 1, opacity: 0.9 }}>
            {selectedDate.format("dddd, D MMMM YYYY")}
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="flex-start">
          <Grid item xs={12} md={8}>
            <Stack>
              {dailyAppointments.length > 0 ? (
                dailyAppointments.map((app) => (
                  <AppointmentCard
                    key={app.id}
                    time={app.time}
                    status={app.status}
                    title={app.ownerName}
                    subtitle={
                      <Typography variant="h6">
                        Κατοικίδιο: <strong>{app.petName}</strong> (
                        {app.petType})
                      </Typography>
                    }
                    details={`"${app.reason}"`}
                    actions={
                      <>
                        {app.status === "pending" && (
                          <>
                            <Button
                              variant="contained"
                              color="success"
                              size="large"
                              startIcon={<CheckCircleIcon />}
                              onClick={() => handleAccept(app.id)}
                              fullWidth
                              sx={{ py: 1.5 }}
                            >
                              Αποδοχή
                            </Button>
                            <Button
                              variant="outlined"
                              color="error"
                              size="large"
                              startIcon={<CancelIcon />}
                              onClick={() => handleCancelClick(app.id)}
                              fullWidth
                              sx={{ py: 1.5 }}
                            >
                              Απόρριψη
                            </Button>
                          </>
                        )}
                        {app.status === "confirmed" && (
                          <Button
                            variant="outlined"
                            color="error"
                            size="large"
                            onClick={() => handleCancelClick(app.id)}
                            fullWidth
                            sx={{ py: 1.5 }}
                          >
                            Ακύρωση Ραντεβού
                          </Button>
                        )}
                        {app.status === "cancelled" && (
                          <Typography
                            variant="h6"
                            color="error"
                            align="center"
                            fontWeight="bold"
                          >
                            ΑΚΥΡΩΘΗΚΕ
                          </Typography>
                        )}
                      </>
                    }
                  />
                ))
              ) : (
                <Paper
                  sx={{
                    p: 6,
                    textAlign: "center",
                    bgcolor: "#f5f5f5",
                    borderRadius: 3,
                  }}
                >
                  <Typography variant="h5" color="text.secondary">
                    Κανένα ραντεβού για αυτή την ημερομηνία.
                  </Typography>
                </Paper>
              )}
            </Stack>
          </Grid>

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
              <Box sx={{ bgcolor: "#1e2b5d", p: 3, textAlign: "center" }}>
                <Typography
                  variant="h5"
                  sx={{ color: "#fff", fontWeight: "bold" }}
                >
                  Ημερολόγιο
                </Typography>
              </Box>
              <Box sx={{ p: 2 }}>
                <DateCalendar
                  value={selectedDate}
                  onChange={(newDate) => setSelectedDate(newDate)}
                  sx={{
                    width: "100%",
                    "& .MuiPickersDay-root": {
                      fontSize: "1.2rem",
                      fontWeight: 600,
                      width: "40px",
                      height: "40px",
                    },
                    "& .Mui-selected": { bgcolor: "#1e2b5d !important" },
                  }}
                />
              </Box>
            </Paper>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: "#e8f5e9",
                border: "1px solid #c8e6c9",
                borderRadius: 3,
              }}
            >
              <Typography
                variant="h6"
                fontWeight="bold"
                color="success.main"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <EventIcon fontSize="large" /> Σύνοψη Ημέρας
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, fontSize: "1.1rem" }}>
                Σύνολο Ραντεβού: <strong>{dailyAppointments.length}</strong>
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Dialog
          open={openCancelDialog}
          onClose={() => setOpenCancelDialog(false)}
          PaperProps={{ sx: { p: 1, borderRadius: 3 } }}
        >
          <DialogTitle
            sx={{ fontSize: "1.4rem", fontWeight: "bold", color: "#d32f2f" }}
          >
            Ακύρωση Ραντεβού
          </DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ fontSize: "1.1rem" }}>
              Είστε σίγουροι ότι θέλετε να ακυρώσετε αυτό το ραντεβού;
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpenCancelDialog(false)} size="large">
              Επιστροφή
            </Button>
            <Button
              onClick={confirmCancel}
              color="error"
              variant="contained"
              size="large"
            >
              Επιβεβαίωση
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </LocalizationProvider>
  );
};

export default VetAppointments;
