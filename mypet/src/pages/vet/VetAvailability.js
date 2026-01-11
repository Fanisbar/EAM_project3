import React, { useState, useEffect } from "react";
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
  CircularProgress,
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
import CheckIcon from "@mui/icons-material/Check";

import Navigation from "../../components/Navigation";

dayjs.locale("el");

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
  const [selectedProcedure, setSelectedProcedure] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [startTime, setStartTime] = useState(
    dayjs().set("hour", 9).set("minute", 0)
  );
  const [endTime, setEndTime] = useState(
    dayjs().set("hour", 17).set("minute", 0)
  );

  const [validFrom, setValidFrom] = useState(dayjs());
  const [validTo, setValidTo] = useState(dayjs().add(1, "month"));

  const [availabilityList, setAvailabilityList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchAvail = async () => {
      if (!user) return;
      try {
        const res = await fetch(
          `http://localhost:5000/availabilities?vetId=${user.id}`
        );
        const data = await res.json();
        setAvailabilityList(data.reverse());
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAvail();
  }, [user]);

  const handleDayChange = (event, newDays) => {
    setSelectedDays(newDays);
  };

  const handleAdd = async () => {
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

    const newEntry = {
      vetId: user.id,
      type: selectedProcedure, // Procedure is back
      days: selectedDays,
      timeStart: startTime.format("HH:mm"),
      timeEnd: endTime.format("HH:mm"),
      dateStart: validFrom.format("YYYY-MM-DD"), // Saving as ISO for FindVet compatibility
      dateEnd: validTo.format("YYYY-MM-DD"),
    };

    try {
      const res = await fetch("http://localhost:5000/availabilities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEntry),
      });

      if (res.ok) {
        const savedEntry = await res.json();
        setAvailabilityList([savedEntry, ...availabilityList]);
        setSelectedProcedure("");
        setSelectedDays([]);
        setSnackbarOpen(true);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteClick = (id) => {
    setItemToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await fetch(`http://localhost:5000/availabilities/${itemToDelete}`, {
        method: "DELETE",
      });
      setAvailabilityList((prev) =>
        prev.filter((item) => item.id !== itemToDelete)
      );
    } catch (e) {
      console.error(e);
    }
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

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
            { label: "Δήλωση Διαθεσιμότητας" },
          ]}
        />

        <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
          <Typography variant="h2" sx={{ mb: 1 }}>
            Δήλωση Διαθεσιμότητας
          </Typography>

          <Grid container spacing={4}>
            {/* LEFT COLUMN: FORM */}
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
                  Νέα Καταχώριση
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
                      Επιλογή Ημερών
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
                          sx={{ flexGrow: 1, borderRadius: 1 }}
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

                {loading ? (
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <CircularProgress />
                  </Box>
                ) : (
                  <TableContainer>
                    <Table sx={{ minWidth: 650 }}>
                      <TableHead sx={{ bgcolor: "#f9f9f9" }}>
                        <TableRow>
                          <TableCell sx={{ fontWeight: "bold" }}>
                            Ιατρική Πράξη
                          </TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>
                            Περίοδος
                          </TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>
                            Ημέρες
                          </TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>
                            Ώρες
                          </TableCell>
                          <TableCell align="right" />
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
                                  {row.type || "Γενικό"}
                                </Box>
                              </TableCell>
                              <TableCell sx={{ whiteSpace: "nowrap" }}>
                                {dayjs(row.dateStart).format("DD/MM/YYYY")}{" "}
                                <br /> έως{" "}
                                {dayjs(row.dateEnd).format("DD/MM/YYYY")}
                              </TableCell>
                              <TableCell
                                sx={{ maxWidth: 200, wordBreak: "break-word" }}
                              >
                                {row.days ? row.days.join(", ") : "-"}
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
                )}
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
