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
  Divider,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";
import "dayjs/locale/el";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import EventIcon from "@mui/icons-material/Event";

import Navigation from "../../components/Navigation";
import AppointmentCard from "../../components/common/AppointmentCard";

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

  const breadcrumbs = [
    { label: "Αρχική", path: "/vet" },
    { label: "Ραντεβού", path: null },
  ];

  const dailyAppointments = appointments.filter((app) =>
    app.dateObj.isSame(selectedDate, "day")
  );

  /* ================= HANDLERS ================= */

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

  /* ================= RENDER ================= */

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="el">
      <Navigation
        backLabel="Επιστροφή"
        backPath="/vet"
        crumbs={breadcrumbs}
      />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight="bold">
            Προγραμματισμένα Ραντεβού
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {selectedDate.format("dddd, D MMMM YYYY")}
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="flex-start">
          {/* ===== LEFT: Appointments ===== */}
          <Grid item xs={12} md={8}>
            {dailyAppointments.length > 0 ? (
              dailyAppointments.map((app) => (
                <AppointmentCard
                  key={app.id}
                  time={app.time}
                  status={app.status}
                  title={app.ownerName}
                  subtitle={
                    <Typography variant="body1">
                      Κατοικίδιο: <strong>{app.petName}</strong> ({app.petType})
                    </Typography>
                  }
                  details={`Αιτία επίσκεψης: ${app.reason}`}
                  actions={
                    <>
                      {app.status === "pending" && (
                        <>
                          <Button
                            variant="contained"
                            color="success"
                            startIcon={<CheckCircleIcon />}
                            onClick={() => handleAccept(app.id)}
                          >
                            Αποδοχή
                          </Button>
                          <Button
                            variant="outlined"
                            color="error"
                            startIcon={<CancelIcon />}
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
                          onClick={() => handleCancelClick(app.id)}
                        >
                          Ακύρωση
                        </Button>
                      )}

                      {app.status === "cancelled" && (
                        <Typography
                          color="error"
                          fontWeight="bold"
                          sx={{ mt: 1 }}
                        >
                          Ακυρωμένο
                        </Typography>
                      )}
                    </>
                  }
                />
              ))
            ) : (
              <Paper
                sx={{
                  p: 5,
                  textAlign: "center",
                  bgcolor: "#f9f9f9",
                  borderRadius: 3,
                }}
              >
                <Typography variant="h6" color="text.secondary">
                  Δεν υπάρχουν ραντεβού για αυτή την ημερομηνία
                </Typography>
              </Paper>
            )}
          </Grid>

          {/* ===== RIGHT: Calendar & Summary ===== */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{ position: { md: "sticky" }, top: 24 }}
          >
            <Paper sx={{ borderRadius: 3, mb: 3 }}>
              <Box sx={{ p: 2 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                  Ημερολόγιο
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <DateCalendar
                  value={selectedDate}
                  onChange={(newDate) => setSelectedDate(newDate)}
                />
              </Box>
            </Paper>

            <Paper
              sx={{
                p: 3,
                bgcolor: "#f1f8f4",
                borderRadius: 3,
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1}>
                <EventIcon color="success" />
                <Typography variant="h6" fontWeight="bold">
                  Σύνοψη Ημέρας
                </Typography>
              </Stack>

              <Typography sx={{ mt: 2 }}>
                Σύνολο ραντεβού: <strong>{dailyAppointments.length}</strong>
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* ===== Cancel Dialog ===== */}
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
          <DialogActions>
            <Button onClick={() => setOpenCancelDialog(false)}>Πίσω</Button>
            <Button color="error" variant="contained" onClick={confirmCancel}>
              Επιβεβαίωση
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </LocalizationProvider>
  );
};

export default VetAppointments;
