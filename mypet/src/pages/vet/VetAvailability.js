import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  MenuItem,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Snackbar,
  Alert,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import "dayjs/locale/el";

import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import DeleteIcon from "@mui/icons-material/Delete";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import Navigation from "../../components/Navigation";

dayjs.locale("el");

// --- MOCK DATA ---
const initialAvailability = [
  {
    id: 1,
    type: "Εξέταση",
    days: ["Δευτέρα", "Τετάρτη"],
    timeStart: "09:00",
    timeEnd: "14:00",
    dateStart: "01/11/2025",
    dateEnd: "30/11/2025",
  },
  {
    id: 2,
    type: "Χειρουργείο",
    days: ["Παρασκευή"],
    timeStart: "08:00",
    timeEnd: "12:00",
    dateStart: "05/11/2025",
    dateEnd: "05/11/2025",
  },
];

const procedures = [
  "Εξέταση",
  "Εμβολιασμός",
  "Στείρωση",
  "Χειρουργείο",
  "Επείγον",
  "Άλλο",
];

const daysOfWeek = [
  { val: "Δευτέρα", label: "ΔΕΥ" },
  { val: "Τρίτη", label: "ΤΡΙ" },
  { val: "Τετάρτη", label: "ΤΕΤ" },
  { val: "Πέμπτη", label: "ΠΕΜ" },
  { val: "Παρασκευή", label: "ΠΑΡ" },
  { val: "Σάββατο", label: "ΣΑΒ" },
  { val: "Κυριακή", label: "ΚΥΡ" },
];

const VetAvailability = () => {
  // State Form
  const [selectedProcedure, setSelectedProcedure] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [startTime, setStartTime] = useState(
    dayjs().set("hour", 9).set("minute", 0)
  );
  const [endTime, setEndTime] = useState(
    dayjs().set("hour", 17).set("minute", 0)
  );

  // Dates State
  const [validFrom, setValidFrom] = useState(dayjs());
  const [validTo, setValidTo] = useState(dayjs().add(1, "month"));

  // State List
  const [availabilityList, setAvailabilityList] = useState(initialAvailability);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);

  // --- DELETE DIALOG STATE ---
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // --- HANDLERS ---

  const handleDayChange = (event, newDays) => {
    setSelectedDays(newDays);
  };

  const handleAdd = () => {
    if (
      !selectedProcedure ||
      selectedDays.length === 0 ||
      !startTime ||
      !endTime ||
      !validFrom ||
      !validTo
    ) {
      setErrorOpen(true);
      return;
    }

    if (endTime.isBefore(startTime)) {
      alert("Η ώρα λήξης πρέπει να είναι μετά την ώρα έναρξης.");
      return;
    }

    if (validTo.isBefore(validFrom)) {
      alert("Η ημερομηνία λήξης πρέπει να είναι μετά την ημερομηνία έναρξης.");
      return;
    }

    const newEntry = {
      id: Date.now(),
      type: selectedProcedure,
      days: selectedDays,
      timeStart: startTime.format("HH:mm"),
      timeEnd: endTime.format("HH:mm"),
      dateStart: validFrom.format("DD/MM/YYYY"),
      dateEnd: validTo.format("DD/MM/YYYY"),
    };

    setAvailabilityList([newEntry, ...availabilityList]);
    setSelectedProcedure("");
    setSelectedDays([]);
    setSnackbarOpen(true);
  };

  const handleDeleteClick = (id) => {
    setItemToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    setAvailabilityList((prev) =>
      prev.filter((item) => item.id !== itemToDelete)
    );
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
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
            { label: "Δήλωση Διαθεσιμότητας" },
          ]}
        />

        <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
          {/* TITLE */}
          <Typography variant="h2" sx={{ mb: 1 }}>
            Δήλωση Διαθεσιμότητας
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            Ορίστε τις ημέρες, ώρες και το διάστημα ισχύος για τα ραντεβού σας.
          </Typography>

          <Grid container spacing={4}>
            {/* LEFT COLUMN: FORM */}
            {/* Χρησιμοποιώ md={4} αντί για lg={4} για να μένει περισσότερο χρόνο αριστερά */}
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 4,
                  borderRadius: 3,
                  height: "100%",
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <AddCircleOutlineIcon color="primary" />
                  Νέα Καταχώρηση
                </Typography>
                <Divider sx={{ mb: 3 }} />

                <Stack spacing={3}>
                  <TextField
                    select
                    label="Είδος Ιατρικής Πράξης"
                    fullWidth
                    value={selectedProcedure}
                    onChange={(e) => setSelectedProcedure(e.target.value)}
                  >
                    {procedures.map((proc) => (
                      <MenuItem key={proc} value={proc}>
                        {proc}
                      </MenuItem>
                    ))}
                  </TextField>

                  <Box>
                    <Typography
                      variant="subtitle2"
                      gutterBottom
                      color="text.secondary"
                    >
                      Περίοδος Ισχύος
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <DatePicker
                        label="Από"
                        value={validFrom}
                        onChange={(v) => setValidFrom(v)}
                        slotProps={{
                          textField: { fullWidth: true, size: "small" },
                        }}
                      />
                      <DatePicker
                        label="Έως"
                        value={validTo}
                        onChange={(v) => setValidTo(v)}
                        slotProps={{
                          textField: { fullWidth: true, size: "small" },
                        }}
                      />
                    </Box>
                  </Box>

                  <Box>
                    <Typography
                      variant="subtitle2"
                      gutterBottom
                      color="text.secondary"
                    >
                      Επιλογή Ημερών (Επανάληψη)
                    </Typography>
                    <ToggleButtonGroup
                      value={selectedDays}
                      onChange={handleDayChange}
                      aria-label="days"
                      color="primary"
                      size="small"
                      fullWidth
                      sx={{ flexWrap: "wrap", gap: 0.5 }}
                    >
                      {daysOfWeek.map((day) => (
                        <ToggleButton
                          key={day.val}
                          value={day.val}
                          sx={{
                            flexGrow: 1,
                            borderRadius: 1,
                            border: "1px solid rgba(0,0,0,0.12) !important",
                            "&.Mui-selected, &.Mui-selected:hover": {
                              bgcolor: "primary.main",
                              color: "white",
                              fontWeight: "bold",
                            },
                          }}
                        >
                          {day.label}
                        </ToggleButton>
                      ))}
                    </ToggleButtonGroup>
                  </Box>

                  <Box>
                    <Typography
                      variant="subtitle2"
                      gutterBottom
                      color="text.secondary"
                    >
                      Ώρες Λειτουργίας
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <TimePicker
                        label="Έναρξη"
                        value={startTime}
                        onChange={(newValue) => setStartTime(newValue)}
                        slotProps={{
                          textField: { fullWidth: true, size: "small" },
                        }}
                      />
                      <TimePicker
                        label="Λήξη"
                        value={endTime}
                        onChange={(newValue) => setEndTime(newValue)}
                        slotProps={{
                          textField: { fullWidth: true, size: "small" },
                        }}
                      />
                    </Box>
                  </Box>

                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<AddCircleOutlineIcon />}
                    onClick={handleAdd}
                    sx={{ mt: 2, py: 1.5 }}
                  >
                    Προσθήκη
                  </Button>
                </Stack>
              </Paper>
            </Grid>

            {/* RIGHT COLUMN: LIST */}
            {/* Χρησιμοποιώ md={8} αντί για lg={8} */}
            <Grid item xs={12} md={8}>
              <Paper
                sx={{
                  p: 4,
                  borderRadius: 3,
                  minHeight: "100%",
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <EventAvailableIcon color="primary" />
                  Τρέχουσες Διαθεσιμότητες
                </Typography>
                <Divider sx={{ mb: 3 }} />

                <TableContainer>
                  <Table sx={{ minWidth: 650 }}>
                    <TableHead sx={{ bgcolor: "#f9f9f9" }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Ιατρική Πράξη
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Περίοδος Ισχύος
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Ημέρες
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>Ώρες</TableCell>
                        <TableCell align="right" sx={{ fontWeight: "bold" }} />
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {availabilityList.length === 0 ? (
                        <TableRow>
                          <TableCell
                            colSpan={5}
                            align="center"
                            sx={{
                              py: 4,
                              fontStyle: "italic",
                              color: "text.secondary",
                            }}
                          >
                            Δεν έχει οριστεί διαθεσιμότητα ακόμα.
                          </TableCell>
                        </TableRow>
                      ) : (
                        availabilityList.map((row) => (
                          <TableRow key={row.id} hover>
                            <TableCell>
                              <Box
                                sx={{
                                  display: "inline-block",
                                  bgcolor: "#e3f2fd",
                                  color: "#1565c0",
                                  px: 1.5,
                                  py: 0.5,
                                  borderRadius: 2,
                                  fontWeight: "600",
                                  fontSize: "0.85rem",
                                }}
                              >
                                {row.type}
                              </Box>
                            </TableCell>
                            <TableCell sx={{ whiteSpace: "nowrap" }}>
                              {row.dateStart} <br /> έως {row.dateEnd}
                            </TableCell>

                            {/* --- ΒΕΛΤΙΩΣΗ ΕΔΩ --- */}
                            {/* Περιορίζουμε το πλάτος και αφήνουμε το κείμενο να αναδιπλώνεται (wrap) */}
                            <TableCell
                              sx={{
                                maxWidth: 200, // Μέγιστο πλάτος
                                whiteSpace: "normal", // Επιτρέπει την αναδίπλωση
                                wordBreak: "break-word", // Κόβει τις λέξεις αν χρειαστεί
                              }}
                            >
                              {row.days.join(", ")}
                            </TableCell>

                            <TableCell sx={{ whiteSpace: "nowrap" }}>
                              {row.timeStart} - {row.timeEnd}
                            </TableCell>
                            <TableCell align="right">
                              <IconButton
                                color="error"
                                onClick={() => handleDeleteClick(row.id)}
                                size="small"
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>

          {/* DELETE DIALOG */}
          <Dialog
            open={deleteConfirmOpen}
            onClose={() => setDeleteConfirmOpen(false)}
          >
            <DialogTitle color="error">Διαγραφή Διαθεσιμότητας</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Είστε σίγουροι ότι θέλετε να διαγράψετε αυτή την καταχώρηση; Η
                ενέργεια δεν μπορεί να αναιρεθεί.
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDeleteConfirmOpen(false)}>
                Ακύρωση
              </Button>
              <Button
                onClick={handleConfirmDelete}
                color="error"
                variant="contained"
                autoFocus
              >
                Διαγραφή
              </Button>
            </DialogActions>
          </Dialog>

          <Snackbar
            open={snackbarOpen}
            autoHideDuration={3000}
            onClose={() => setSnackbarOpen(false)}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert severity="success" variant="filled">
              Η διαθεσιμότητα προστέθηκε επιτυχώς!
            </Alert>
          </Snackbar>

          <Snackbar
            open={errorOpen}
            autoHideDuration={3000}
            onClose={() => setErrorOpen(false)}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert severity="error" variant="filled">
              Παρακαλώ συμπληρώστε όλα τα πεδία.
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </LocalizationProvider>
  );
};

export default VetAvailability;
