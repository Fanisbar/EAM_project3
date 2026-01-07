import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Grid,
  Button,
  Avatar,
  Stack,
  Paper,
  Collapse,
  Card,
  Chip,
  Rating,
  MenuItem,
  FormControl,
  Select,
  InputLabel,
  Checkbox,
  ListItemText as MuiListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  OutlinedInput,
  IconButton,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

import SearchIcon from "@mui/icons-material/Search";
import PlaceIcon from "@mui/icons-material/Place";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CloseIcon from "@mui/icons-material/Close";

import Navigation from "../../components/Navigation";
import Header from "../../components/Header";

// --- MOCK DATA ---
const reviewsData = [
  {
    id: 1,
    user: "Μαρία Γ.",
    rating: 5,
    date: "10/10/2025",
    text: "Εξαιρετικός γιατρός, πολύ φιλικός!",
  },
  {
    id: 2,
    user: "Γιάννης Π.",
    rating: 4,
    date: "05/09/2025",
    text: "Πολύ καλός αλλά καθυστέρησε λίγο.",
  },
];

// Helper για να φτιάξουμε πολλές ώρες
const generateSlots = (day) => [
  { day, time: "09:00" },
  { day, time: "09:30" },
  { day, time: "10:00" },
  { day, time: "11:30" },
  { day, time: "12:00" },
  { day, time: "17:00" },
  { day, time: "17:30" },
  { day, time: "18:00" },
  { day, time: "18:30" },
];

const vets = [
  {
    id: 1,
    name: "Δρ. Σωτήρης Χαϊδοχέρης",
    specialty: "Παθολόγος - Χειρουργός",
    area: "Περιστέρι",
    address: "Λεωφ. Πατησίων 128, Περιστέρι 12145",
    rating: 4.8,
    reviewsCount: 51,
    price: "30€",
    image: "",
    bio: "Ο Σωτήρης Χαϊδοχέρης είναι κτηνίατρος μικρών ζώων με εξειδίκευση στην κλινική εξέταση, στους εμβολιασμούς και στην τοποθέτηση microchip.",
    services: [
      "Εξέταση",
      "Εμβολιασμός",
      "Μικροτσίπ",
      "Χειρουργείο",
      "Ακτινογραφίες",
      "Υπέρηχος",
    ],
    quickSlots: [
      { id: "s1", day: "Σήμερα", time: "17:30" },
      { id: "s2", day: "Σήμερα", time: "18:00" },
      { id: "s3", day: "Αύριο", time: "09:30" },
    ],
    // Πλήρες πρόγραμμα (Mock)
    fullSchedule: {
      Δευτέρα: generateSlots("Δευτέρα"),
      Τρίτη: generateSlots("Τρίτη"),
      Τετάρτη: generateSlots("Τετάρτη").slice(0, 4), // Λιγότερες ώρες
      Πέμπτη: generateSlots("Πέμπτη"),
      Παρασκευή: generateSlots("Παρασκευή"),
    },
  },
  {
    id: 2,
    name: "Δρ. Νάγια Γαβγιανού",
    specialty: "Δερματολόγος Ζώων",
    area: "Κέντρο",
    address: "Δερματολόγου Ζώων 55, Κέντρο 54633",
    rating: 4.9,
    reviewsCount: 120,
    price: "40€",
    image: "",
    bio: "Η Νάγια Γαβγιανού είναι Κτηνίατρος μικρών ζώων με εξειδίκευση στη Δερματολογία.",
    services: ["Δερματολογικός Έλεγχος", "Αλλεργίες", "Εξέταση"],
    quickSlots: [
      { id: "s4", day: "Αύριο", time: "10:00" },
      { id: "s5", day: "Αύριο", time: "12:30" },
      { id: "s6", day: "Πέμπτη", time: "16:00" },
    ],
    fullSchedule: {
      Δευτέρα: [],
      Τρίτη: generateSlots("Τρίτη"),
      Τετάρτη: generateSlots("Τετάρτη"),
      Πέμπτη: generateSlots("Πέμπτη").slice(4),
      Παρασκευή: generateSlots("Παρασκευή"),
    },
  },
];

const locations = [
  "Όλες οι περιοχές",
  "Περιστέρι",
  "Κέντρο",
  "Γλυφάδα",
  "Κηφισιά",
];
const availabilities = ["Οποτεδήποτε", "Σήμερα", "Αύριο", "Αυτή την εβδομάδα"];
const serviceOptions = [
  "Εξέταση",
  "Εμβολιασμός",
  "Χειρουργείο",
  "Δερματολογικό",
  "Οφθαλμολογικό",
  "Ακτινογραφίες",
];

const FindVet = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isPublic = !location.pathname.startsWith("/owner");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("Όλες οι περιοχές");
  const [selectedAvailability, setSelectedAvailability] =
    useState("Οποτεδήποτε");

  const [selectedServices, setSelectedServices] = useState([
    "Όλες οι υπηρεσίες",
  ]);

  const [expandedBioId, setExpandedBioId] = useState(null);

  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [selectedVetForReviews, setSelectedVetForReviews] = useState(null);

  const [slotsOpen, setSlotsOpen] = useState(false);
  const [selectedVetForSlots, setSelectedVetForSlots] = useState(null);

  const toggleBio = (id) => setExpandedBioId(expandedBioId === id ? null : id);

  const handleOpenReviews = (vet) => {
    setSelectedVetForReviews(vet);
    setReviewsOpen(true);
  };

  const handleOpenSlots = (vet) => {
    setSelectedVetForSlots(vet);
    setSlotsOpen(true);
  };

  const handleBooking = (vet, slot) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.role === "owner") {
      navigate("/owner/find_vets/book_appointment", { state: { vet, slot } });
    } else {
      navigate("/book_appointment", { state: { vet, slot, isGuest: true } });
    }
  };

  const handleServiceChange = (event) => {
    const {
      target: { value },
    } = event;
    const newVal = typeof value === "string" ? value.split(",") : value;

    if (newVal.includes("Όλες οι υπηρεσίες")) {
      if (selectedServices.includes("Όλες οι υπηρεσίες")) {
        const withoutAll = newVal.filter((s) => s !== "Όλες οι υπηρεσίες");
        setSelectedServices(
          withoutAll.length > 0 ? withoutAll : ["Όλες οι υπηρεσίες"]
        );
      } else {
        setSelectedServices(["Όλες οι υπηρεσίες"]);
      }
    } else {
      if (newVal.length === 0) setSelectedServices(["Όλες οι υπηρεσίες"]);
      else setSelectedServices(newVal);
    }
  };

  const filteredVets = vets.filter((vet) => {
    const matchesSearch =
      vet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vet.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesArea =
      selectedArea === "Όλες οι περιοχές" || vet.area === selectedArea;

    const isAllServices = selectedServices.includes("Όλες οι υπηρεσίες");
    const matchesServices =
      isAllServices || selectedServices.every((s) => vet.services.includes(s));

    return matchesSearch && matchesArea && matchesServices;
  });

  return (
    <Box sx={{ paddingTop: isPublic ? "76px" : 0 }}>
      {isPublic && <Header />}

      <Navigation
        backLabel="Επιστροφή"
        backPath={isPublic ? "/" : "/owner"}
        crumbs={[
          { label: "Αρχική", path: "/" },
          !isPublic && { label: "Ιδιοκτήτης", path: "/owner" },
          { label: "Αναζήτηση Κτηνιάτρου" },
        ].filter(Boolean)}
      />

      <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
        <Typography variant="h2" sx={{ mb: 1 }}>
          Αναζήτηση Κτηνιάτρου
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Βρείτε τον κατάλληλο γιατρό για το κατοικίδιό σας και κλείστε ραντεβού
          άμεσα.
        </Typography>

        <Paper
          sx={{
            p: 4,
            width: "100%",
            boxSizing: "border-box",
            minHeight: "60vh",
          }}
        >
          {/* --- ΦΙΛΤΡΑ --- */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 5,
              bgcolor: "#f8f9fa",
              borderRadius: 3,
              border: "1px solid #e0e0e0",
            }}
          >
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} lg={4}>
                <TextField
                  fullWidth
                  label="Αναζήτηση ιατρού ή ειδικότητας"
                  placeholder="π.χ. Παθολόγος..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                    style: { backgroundColor: "white" },
                  }}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} sm={6} lg={3}>
                <TextField
                  select
                  fullWidth
                  label="Περιοχή"
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  sx={{ bgcolor: "white" }}
                >
                  {locations.map((loc) => (
                    <MenuItem key={loc} value={loc}>
                      {loc}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6} lg={2}>
                <TextField
                  select
                  fullWidth
                  label="Πότε;"
                  value={selectedAvailability}
                  onChange={(e) => setSelectedAvailability(e.target.value)}
                  sx={{ bgcolor: "white" }}
                >
                  {availabilities.map((av) => (
                    <MenuItem key={av} value={av}>
                      {av}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={12} lg={3}>
                <FormControl fullWidth sx={{ bgcolor: "white" }}>
                  <InputLabel id="services-label">Υπηρεσίες</InputLabel>
                  <Select
                    labelId="services-label"
                    id="services-select"
                    multiple
                    value={selectedServices}
                    onChange={handleServiceChange}
                    input={<OutlinedInput label="Υπηρεσίες" />}
                    renderValue={(selected) => {
                      if (selected.includes("Όλες οι υπηρεσίες")) {
                        return "Όλες οι υπηρεσίες";
                      }
                      return `${selected.length} επιλεγμένες`;
                    }}
                    MenuProps={{ PaperProps: { sx: { maxHeight: 300 } } }}
                  >
                    <MenuItem value="Όλες οι υπηρεσίες">
                      <Checkbox
                        checked={
                          selectedServices.indexOf("Όλες οι υπηρεσίες") > -1
                        }
                      />
                      <MuiListItemText primary="Όλες οι υπηρεσίες" />
                    </MenuItem>
                    {serviceOptions.map((name) => (
                      <MenuItem key={name} value={name}>
                        <Checkbox
                          checked={selectedServices.indexOf(name) > -1}
                        />
                        <MuiListItemText primary={name} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Paper>

          {/* --- RESULTS --- */}
          <Stack spacing={4}>
            {filteredVets.map((vet) => (
              <Card
                key={vet.id}
                variant="outlined"
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", lg: "row" },
                  borderRadius: 3,
                  transition: "all 0.3s",
                  "&:hover": { boxShadow: 6, borderColor: "primary.main" },
                }}
              >
                {/* LEFT */}
                <Box
                  sx={{
                    p: 4,
                    flex: 1.5,
                    borderRight: { lg: "1px solid #f0f0f0" },
                  }}
                >
                  <Box sx={{ display: "flex", gap: 3 }}>
                    <Avatar
                      sx={{
                        width: 90,
                        height: 90,
                        bgcolor: "#1e2b5d",
                        fontSize: "2.5rem",
                        boxShadow: 3,
                      }}
                      src={vet.image}
                    >
                      {vet.name[0]}
                    </Avatar>
                    <Box>
                      <Typography
                        variant="h5"
                        fontWeight="bold"
                        color="#1e2b5d"
                      >
                        {vet.name}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        fontWeight="bold"
                        color="text.secondary"
                        gutterBottom
                      >
                        {vet.specialty}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ mb: 2 }}
                      >
                        <Rating
                          value={vet.rating}
                          readOnly
                          precision={0.1}
                          size="small"
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            textDecoration: "underline",
                            cursor: "pointer",
                            color: "primary.main",
                            fontWeight: "bold",
                          }}
                          onClick={() => handleOpenReviews(vet)}
                        >
                          ({vet.reviewsCount} αξιολογήσεις)
                        </Typography>
                      </Stack>

                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ flexWrap: "wrap", gap: 1 }}
                      >
                        {vet.services.map((serv) => (
                          <Chip
                            key={serv}
                            label={serv}
                            size="small"
                            sx={{
                              bgcolor: "#e3f2fd",
                              color: "#1565c0",
                              fontWeight: 500,
                            }}
                          />
                        ))}
                      </Stack>
                    </Box>
                  </Box>

                  <Box sx={{ mt: 3 }}>
                    <Button
                      onClick={() => toggleBio(vet.id)}
                      endIcon={
                        expandedBioId === vet.id ? (
                          <ExpandLessIcon />
                        ) : (
                          <ExpandMoreIcon />
                        )
                      }
                      sx={{
                        textTransform: "none",
                        color: "text.secondary",
                        pl: 0,
                      }}
                    >
                      Βιογραφικό & Πληροφορίες
                    </Button>
                    <Collapse in={expandedBioId === vet.id}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mt: 1,
                          p: 2,
                          bgcolor: "#fafafa",
                          borderRadius: 2,
                          border: "1px dashed #ccc",
                        }}
                      >
                        {vet.bio}
                      </Typography>
                    </Collapse>
                  </Box>
                </Box>

                {/* RIGHT */}
                <Box
                  sx={{
                    p: 4,
                    flex: 1,
                    bgcolor: "#fbfbfb",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ mb: 3 }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="flex-start"
                      sx={{ mb: 1 }}
                    >
                      <PlaceIcon color="action" />
                      <Typography
                        variant="body1"
                        fontWeight="bold"
                        color="text.secondary"
                      >
                        {vet.address}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="caption"
                      sx={{ ml: 4, fontSize: "0.9rem" }}
                    >
                      Κόστος επίσκεψης από: <strong>{vet.price}</strong>
                    </Typography>
                  </Box>

                  <Box>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      sx={{
                        mb: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <CalendarMonthIcon fontSize="small" color="primary" />{" "}
                      Επόμενη διαθεσιμότητα:
                    </Typography>

                    <Grid container spacing={1.5}>
                      {vet.quickSlots.map((slot) => (
                        <Grid item xs={4} key={slot.id}>
                          <Paper
                            onClick={() => handleBooking(vet, slot)}
                            sx={{
                              p: 1.5,
                              textAlign: "center",
                              cursor: "pointer",
                              border: "1px solid #e0e0e0",
                              borderRadius: 2,
                              transition: "all 0.2s",
                              "&:hover": {
                                borderColor: "primary.main",
                                bgcolor: "#e3f2fd",
                                transform: "scale(1.05)",
                              },
                            }}
                          >
                            <Typography
                              variant="caption"
                              display="block"
                              color="text.secondary"
                            >
                              {slot.day}
                            </Typography>
                            <Typography
                              variant="subtitle2"
                              fontWeight="bold"
                              color="primary.main"
                            >
                              {slot.time}
                            </Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>

                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      sx={{ mt: 3, py: 1.5, fontWeight: "bold" }}
                      onClick={() => handleOpenSlots(vet)}
                    >
                      Προβολή όλων των ωρών
                    </Button>
                  </Box>
                </Box>
              </Card>
            ))}
          </Stack>
        </Paper>

        {/* --- REVIEWS DIALOG --- */}
        <Dialog
          open={reviewsOpen}
          onClose={() => setReviewsOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ borderBottom: "1px solid #eee" }}>
            Αξιολογήσεις - {selectedVetForReviews?.name}
          </DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <List>
              {reviewsData.map((rev) => (
                <React.Fragment key={rev.id}>
                  <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar>{rev.user[0]}</Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <Typography variant="subtitle2" fontWeight="bold">
                            {rev.user}
                          </Typography>
                          <Rating value={rev.rating} readOnly size="small" />
                        </Stack>
                      }
                      secondary={
                        <>
                          <Typography
                            variant="caption"
                            display="block"
                            color="text.secondary"
                            sx={{ mb: 0.5 }}
                          >
                            {rev.date}
                          </Typography>
                          <Typography variant="body2" color="text.primary">
                            "{rev.text}"
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                  <Divider component="li" />
                </React.Fragment>
              ))}
            </List>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setReviewsOpen(false)}>Κλείσιμο</Button>
          </DialogActions>
        </Dialog>

        {/* --- FULL SCHEDULE DIALOG --- */}
        <Dialog
          open={slotsOpen}
          onClose={() => setSlotsOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #eee",
              pb: 2,
            }}
          >
            <Box>
              <Typography variant="h6">Διαθέσιμες Ώρες</Typography>
              <Typography variant="subtitle2" color="text.secondary">
                {selectedVetForSlots?.name}
              </Typography>
            </Box>
            <IconButton onClick={() => setSlotsOpen(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ pt: 3, pb: 4 }}>
            <Grid container spacing={2}>
              {selectedVetForSlots &&
                selectedVetForSlots.fullSchedule &&
                Object.entries(selectedVetForSlots.fullSchedule).map(
                  ([day, slots]) => (
                    <Grid item xs={12} sm={6} md={2.4} key={day}>
                      <Paper
                        variant="outlined"
                        sx={{ p: 2, height: "100%", bgcolor: "#fafafa" }}
                      >
                        <Typography
                          variant="subtitle2"
                          fontWeight="bold"
                          align="center"
                          sx={{
                            mb: 2,
                            color: "primary.main",
                            textTransform: "uppercase",
                          }}
                        >
                          {day}
                        </Typography>

                        {slots.length > 0 ? (
                          <Stack spacing={1}>
                            {slots.map((slot, index) => (
                              <Chip
                                key={index}
                                label={slot.time}
                                onClick={() =>
                                  handleBooking(selectedVetForSlots, slot)
                                }
                                sx={{
                                  cursor: "pointer",
                                  fontWeight: 600,
                                  bgcolor: "white",
                                  border: "1px solid #e0e0e0",
                                  "&:hover": {
                                    bgcolor: "primary.main",
                                    color: "white",
                                    borderColor: "primary.main",
                                  },
                                }}
                              />
                            ))}
                          </Stack>
                        ) : (
                          <Typography
                            variant="caption"
                            display="block"
                            align="center"
                            color="text.secondary"
                            sx={{ fontStyle: "italic", mt: 2 }}
                          >
                            -
                          </Typography>
                        )}
                      </Paper>
                    </Grid>
                  )
                )}
            </Grid>
          </DialogContent>
        </Dialog>
      </Container>
    </Box>
  );
};

export default FindVet;
