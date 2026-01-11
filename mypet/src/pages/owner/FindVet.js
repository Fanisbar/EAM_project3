import React, { useState, useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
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
  IconButton,
  CircularProgress,
  InputBase,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import "dayjs/locale/el";

// Icons
import SearchIcon from "@mui/icons-material/Search";
import PlaceIcon from "@mui/icons-material/Place";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import CloseIcon from "@mui/icons-material/Close";
import FilterAltOffIcon from "@mui/icons-material/FilterAltOff";
import EventBusyIcon from "@mui/icons-material/EventBusy";

import Navigation from "../../components/Navigation";
import Header from "../../components/Header";

dayjs.locale("el");
dayjs.extend(isBetween);

const serviceOptions = [
  "Εξέταση",
  "Εμβολιασμός",
  "Χειρουργείο",
  "Δερματολογικό",
  "Οφθαλμολογικό",
  "Ακτινογραφίες",
  "Στείρωση",
  "Επείγον",
];

const FindVet = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isPublic = !location.pathname.startsWith("/owner");

  const [vets, setVets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availableLocations, setAvailableLocations] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("Όλες οι περιοχές");
  const [selectedServices, setSelectedServices] = useState([
    "Όλες οι υπηρεσίες",
  ]);
  const [minRating, setMinRating] = useState(0);
  const [minExperience, setMinExperience] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("any");

  const [expandedBioId, setExpandedBioId] = useState(null);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [selectedVetForReviews, setSelectedVetForReviews] = useState(null);
  const [slotsOpen, setSlotsOpen] = useState(false);
  const [selectedVetForSlots, setSelectedVetForSlots] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const vetsRes = await fetch("http://localhost:5000/users?role=vet");
        const vetsData = await vetsRes.json();

        const availRes = await fetch("http://localhost:5000/availabilities");
        const availData = await availRes.json();

        const reviewsRes = await fetch("http://localhost:5000/reviews");
        const allReviews = await reviewsRes.json();

        const cities = [
          ...new Set(vetsData.map((v) => v.clinicCity).filter(Boolean)),
        ];
        setAvailableLocations(cities);

        const enrichedVets = await Promise.all(
          vetsData.map(async (vet) => {
            const myAvailabilities = availData.filter(
              (a) => a.vetId === vet.id
            );

            let myServices = [...new Set(myAvailabilities.map((a) => a.type))];
            if (myServices.length === 0) myServices = ["Γενική Εξέταση"];

            const quickSlots = calculateQuickSlots(myAvailabilities);
            const fullSchedule = calculateFullSchedule(myAvailabilities);

            const myReviews = allReviews.filter((r) => r.vetId === vet.id);
            const ratingSum = myReviews.reduce((sum, r) => sum + r.rating, 0);
            const avgRating =
              myReviews.length > 0 ? ratingSum / myReviews.length : 0;

            const enrichedReviews = await Promise.all(
              myReviews.map(async (r) => {
                let userName = "Ανώνυμος";
                try {
                  const uRes = await fetch(
                    `http://localhost:5000/users/${r.ownerId}`
                  );
                  const uData = await uRes.json();
                  userName = `${uData.firstName} ${uData.lastName.charAt(0)}.`;
                } catch (e) {}

                return {
                  ...vet,
                  name: `${vet.firstName} ${vet.lastName}`,
                  area: vet.clinicCity || "Αθήνα",
                  price: "30€",

                  rating: avgRating,
                  reviewsCount: myReviews.length,
                };
              })
            );

            enrichedReviews.sort((a, b) => new Date(b.date) - new Date(a.date));

            return {
              ...vet,
              name: `${vet.firstName} ${vet.lastName}`,
              displayLocation: `${vet.clinicCity || "Αθήνα"} - ${
                vet.clinicAddress || ""
              }`,
              area: vet.clinicCity || "Αθήνα",
              price: vet.price || "30€",
              rating: avgRating,
              reviewsCount: myReviews.length,
              reviewsList: enrichedReviews,
              bio: `Ο/Η ${vet.firstName} ${vet.lastName} είναι ${
                vet.specialty || "Κτηνίατρος"
              } με εμπειρία ${vet.experienceYears || "πολλών"} ετών.`,
              experienceYears: parseInt(vet.experienceYears) || 0,
              services: myServices,
              quickSlots: quickSlots,
              fullSchedule: fullSchedule,
            };
          })
        );

        setVets(enrichedVets);
      } catch (err) {
        console.error("Failed to fetch vets:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const calculateQuickSlots = (availabilities) => {
    let slots = [];
    const today = dayjs();

    for (let i = 0; i < 14; i++) {
      const currentDay = today.add(i, "day");
      const dayName = currentDay.format("dddd");

      const rules = availabilities.filter((a) => {
        const matchesDay = a.days.includes(dayName);
        const start = dayjs(a.dateStart);
        const end = dayjs(a.dateEnd);
        const isWithinRange = currentDay.isBetween(start, end, "day", "[]");
        return matchesDay && isWithinRange;
      });

      if (rules.length > 0) {
        let labelDay = dayName;
        if (i === 0) labelDay = "Σήμερα";
        if (i === 1) labelDay = "Αύριο";

        slots.push({
          displayDay: labelDay,
          date: currentDay.format("YYYY-MM-DD"),
          time: rules[0].timeStart,
        });

        if (slots.length >= 3) break;
      }
    }
    return slots;
  };

  const calculateFullSchedule = (availabilities) => {
    let schedule = [];
    const today = dayjs();

    for (let i = 0; i < 30; i++) {
      const currentDay = today.add(i, "day");
      const dayName = currentDay.format("dddd");

      const rules = availabilities.filter((a) => {
        const matchesDay = a.days.includes(dayName);
        const start = dayjs(a.dateStart);
        const end = dayjs(a.dateEnd);
        const isWithinRange = currentDay.isBetween(start, end, "day", "[]");
        return matchesDay && isWithinRange;
      });

      if (rules.length > 0) {
        let daySlots = [];
        rules.forEach((rule) => {
          daySlots.push({
            time: rule.timeStart,
            date: currentDay.format("YYYY-MM-DD"),
            dayName: dayName,
          });
        });

        schedule.push({
          dateLabel: currentDay.format("dddd, DD/MM"),
          slots: daySlots,
        });
      }
    }
    return schedule;
  };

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
    if (!isPublic) {
      navigate("/owner/find_vets/book_appointment", { state: { vet, slot } });
    } else {
      navigate("/book_appointment", { state: { vet, slot, isGuest: true } });
    }
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedArea("Όλες οι περιοχές");
    setSelectedServices(["Όλες οι υπηρεσίες"]);
    setMinRating(0);
    setMinExperience("");
    setAvailabilityFilter("any");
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

  const filteredVets = useMemo(() => {
    return vets.filter((vet) => {
      const matchesSearch =
        vet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (vet.specialty &&
          vet.specialty.toLowerCase().includes(searchTerm.toLowerCase())) ||
        vet.area.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesArea =
        selectedArea === "Όλες οι περιοχές" || vet.area === selectedArea;

      const isAllServices = selectedServices.includes("Όλες οι υπηρεσίες");
      const matchesServices =
        isAllServices ||
        selectedServices.every((s) => vet.services.includes(s));

      const matchesRating = minRating === 0 || vet.rating >= minRating;

      let matchesExperience = true;
      if (minExperience === "5+") matchesExperience = vet.experienceYears >= 5;
      if (minExperience === "10+")
        matchesExperience = vet.experienceYears >= 10;
      if (minExperience === "15+")
        matchesExperience = vet.experienceYears >= 15;

      let matchesAvailability = true;
      if (availabilityFilter !== "any") {
        const availableDates = vet.fullSchedule.flatMap((day) =>
          day.slots.map((s) => s.date)
        );
        const today = dayjs();

        if (availabilityFilter === "today") {
          matchesAvailability = availableDates.includes(
            today.format("YYYY-MM-DD")
          );
        } else if (availabilityFilter === "tomorrow") {
          matchesAvailability = availableDates.includes(
            today.add(1, "day").format("YYYY-MM-DD")
          );
        } else if (availabilityFilter === "week") {
          const nextWeek = today.add(7, "day");
          matchesAvailability = availableDates.some((date) => {
            const d = dayjs(date);
            return (
              (d.isSame(today, "day") || d.isAfter(today)) &&
              d.isBefore(nextWeek)
            );
          });
        } else if (availabilityFilter === "month") {
          matchesAvailability = availableDates.some((date) =>
            dayjs(date).isSame(today, "month")
          );
        }
      }

      return (
        matchesSearch &&
        matchesArea &&
        matchesServices &&
        matchesRating &&
        matchesExperience &&
        matchesAvailability
      );
    });
  }, [
    vets,
    searchTerm,
    selectedArea,
    selectedServices,
    minRating,
    minExperience,
    availabilityFilter,
  ]);

  const hasActiveFilters =
    searchTerm !== "" ||
    selectedArea !== "Όλες οι περιοχές" ||
    !selectedServices.includes("Όλες οι υπηρεσίες") ||
    minRating !== 0 ||
    minExperience !== "" ||
    availabilityFilter !== "any";

  const chipSelectSx = {
    borderRadius: "24px",
    bgcolor: "white",
    height: 40,
    minWidth: 120,
    ".MuiOutlinedInput-notchedOutline": { borderColor: "#cfd8dc" },
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#1976d2" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#1976d2",
    },
    fontSize: "0.9rem",
    fontWeight: 500,
  };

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

      <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: { xs: 2, md: 5 } }}>
        <Paper
          elevation={3}
          component="form"
          sx={{
            p: "4px 8px",
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: "100%",
            borderRadius: "50px",
            mb: 3,
            border: "1px solid #e0e0e0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
          onSubmit={(e) => e.preventDefault()}
        >
          <InputBase
            sx={{ ml: 2, flex: 1, fontSize: "1.1rem", py: 1 }}
            placeholder="Αναζήτηση κτηνιάτρου ανά όνομα, περιοχή ή ειδικότητα..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <IconButton type="button" sx={{ p: "10px", mr: 1 }}>
            <SearchIcon color="primary" />
          </IconButton>
        </Paper>

        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          sx={{ mb: 4, overflowX: "auto", pb: 1, width: "100%" }}
        >
          <FormControl size="small">
            <Select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              displayEmpty
              sx={chipSelectSx}
              renderValue={(selected) => {
                if (selected === "Όλες οι περιοχές")
                  return <span style={{ color: "#555" }}>Περιοχή</span>;
                return selected;
              }}
            >
              <MenuItem value="Όλες οι περιοχές">Όλες οι περιοχές</MenuItem>
              {availableLocations.map((loc) => (
                <MenuItem key={loc} value={loc}>
                  {loc}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small">
            <Select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              displayEmpty
              sx={chipSelectSx}
              renderValue={(selected) => {
                if (selected === "any")
                  return <span style={{ color: "#555" }}>Διαθεσιμότητα</span>;
                switch (selected) {
                  case "today":
                    return "Σήμερα";
                  case "tomorrow":
                    return "Αύριο";
                  case "week":
                    return "Αυτή την εβδομάδα";
                  case "month":
                    return "Αυτόν τον μήνα";
                  default:
                    return "Οποτεδήποτε";
                }
              }}
            >
              <MenuItem value="any">Οποτεδήποτε</MenuItem>
              <MenuItem value="today">Σήμερα</MenuItem>
              <MenuItem value="tomorrow">Αύριο</MenuItem>
              <MenuItem value="week">Αυτή την εβδομάδα</MenuItem>
              <MenuItem value="month">Αυτόν τον μήνα</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small">
            <Select
              multiple
              value={selectedServices}
              onChange={handleServiceChange}
              displayEmpty
              sx={{ ...chipSelectSx, minWidth: 140 }}
              renderValue={(selected) => {
                if (selected.includes("Όλες οι υπηρεσίες"))
                  return <span style={{ color: "#555" }}>Υπηρεσίες</span>;
                return `${selected.length} Επιλογές`;
              }}
            >
              <MenuItem value="Όλες οι υπηρεσίες">
                <Checkbox
                  checked={selectedServices.indexOf("Όλες οι υπηρεσίες") > -1}
                />
                <MuiListItemText primary="Όλες οι υπηρεσίες" />
              </MenuItem>
              {serviceOptions.map((name) => (
                <MenuItem key={name} value={name}>
                  <Checkbox checked={selectedServices.indexOf(name) > -1} />
                  <MuiListItemText primary={name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small">
            <Select
              value={minExperience}
              onChange={(e) => setMinExperience(e.target.value)}
              displayEmpty
              sx={chipSelectSx}
              renderValue={(selected) => {
                if (selected === "")
                  return <span style={{ color: "#555" }}>Εμπειρία</span>;
                return selected;
              }}
            >
              <MenuItem value="">Όλη</MenuItem>
              <MenuItem value="5+">5+ Έτη</MenuItem>
              <MenuItem value="10+">10+ Έτη</MenuItem>
              <MenuItem value="15+">15+ Έτη</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small">
            <Select
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              displayEmpty
              sx={chipSelectSx}
              renderValue={(selected) => {
                if (selected === 0)
                  return <span style={{ color: "#555" }}>Βαθμολογία</span>;
                return `${selected}+ Αστέρια`;
              }}
            >
              <MenuItem value={0}>Όλες</MenuItem>
              <MenuItem value={3}>3+ Αστέρια</MenuItem>
              <MenuItem value={4}>4+ Αστέρια</MenuItem>
              <MenuItem value={4.5}>4.5+ Αστέρια</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ flexGrow: 1 }} />
          <Button
            variant="outlined"
            onClick={handleClearFilters}
            startIcon={<FilterAltOffIcon />}
            disabled={!hasActiveFilters}
            sx={{
              borderRadius: "24px",
              height: 40,
              textTransform: "none",
              borderColor: hasActiveFilters ? "#d32f2f" : "#e0e0e0",
              color: hasActiveFilters ? "#d32f2f" : "#bdbdbd",
              bgcolor: "white",
              px: 3,
              fontWeight: "bold",
              minWidth: "150px",
              "&:hover": {
                borderColor: hasActiveFilters ? "#b71c1c" : "#e0e0e0",
                bgcolor: hasActiveFilters ? "#ffebee" : "white",
                color: hasActiveFilters ? "#b71c1c" : "#bdbdbd",
              },
            }}
          >
            Καθαρισμός
          </Button>
        </Stack>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Stack spacing={3}>
            {filteredVets.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 5 }}>
                <Typography
                  align="center"
                  color="text.secondary"
                  variant="h6"
                  sx={{ mb: 2 }}
                >
                  Δεν βρέθηκαν κτηνίατροι με τα επιλεγμένα κριτήρια.
                </Typography>
                <Button onClick={handleClearFilters} variant="outlined">
                  Καθαρισμός Φίλτρων
                </Button>
              </Box>
            ) : (
              filteredVets.slice(0, 20).map((vet) => (
                <Card
                  key={vet.id}
                  variant="outlined"
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", lg: "row" },
                    borderRadius: 3,
                    transition: "all 0.3s",
                    bgcolor: "white",
                    border: "1px solid #eaeff5",
                    "&:hover": {
                      boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                      borderColor: "primary.main",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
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
                          boxShadow: 3,
                        }}
                        src={vet.image}
                      >
                        {vet.firstName ? vet.firstName[0] : "D"}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h5"
                          fontWeight="bold"
                          color="#102a43"
                        >
                          {vet.name}
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                            color="#627d98"
                          >
                            {vet.specialty}
                          </Typography>

                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 0.5,
                              bgcolor: "#fff8e1",
                              px: 1,
                              borderRadius: 1,
                            }}
                          >
                            <Typography fontWeight="bold" color="orange">
                              {vet.rating > 0 ? vet.rating.toFixed(1) : "-"}
                            </Typography>
                            <Rating
                              value={vet.rating}
                              readOnly
                              precision={0.1}
                              size="small"
                            />
                          </Box>

                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              cursor: "pointer",
                              textDecoration: "underline",
                              "&:hover": { color: "primary.main" },
                            }}
                            onClick={() => handleOpenReviews(vet)}
                          >
                            ({vet.reviewsCount} αξιολογήσεις)
                          </Typography>
                        </Stack>

                        <Stack
                          direction="row"
                          spacing={0.5}
                          alignItems="center"
                          sx={{ mt: 1, color: "text.secondary" }}
                        >
                          <PlaceIcon sx={{ fontSize: 18 }} />
                          <Typography variant="body2">
                            {vet.displayLocation}
                          </Typography>
                        </Stack>

                        {/* --- ΕΜΠΕΙΡΙΑ & ΚΟΣΤΟΣ --- */}
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 1 }}
                        >
                          Εμπειρία: {vet.experienceYears} έτη
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 2,
                            mt: 0.5,
                          }}
                        >
                          <Typography variant="body2" color="text.secondary">
                            Κόστος από:
                          </Typography>
                          <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                            color="#2e7d32"
                          >
                            {vet.price}
                          </Typography>
                        </Box>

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
                              variant="outlined"
                              sx={{
                                bgcolor: "#f0f4f8",
                                color: "#102a43",
                                fontWeight: 500,
                                border: "none",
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
                          "&:hover": {
                            bgcolor: "transparent",
                            textDecoration: "underline",
                          },
                        }}
                      >
                        Σχετικά με τον Κτηνίατρο
                      </Button>
                      <Collapse in={expandedBioId === vet.id}>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            mt: 1,
                            p: 2,
                            bgcolor: "#f8f9fa",
                            borderRadius: 2,
                            borderLeft: "4px solid #1976d2",
                          }}
                        >
                          {vet.bio}
                        </Typography>
                      </Collapse>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      p: 4,
                      flex: 1,
                      bgcolor: "#f8f9fa",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="subtitle2"
                        fontWeight="bold"
                        sx={{ mb: 2, color: "#333" }}
                      >
                        Επόμενη διαθεσιμότητα:
                      </Typography>

                      <Grid container spacing={1.5}>
                        {vet.quickSlots.length > 0 ? (
                          vet.quickSlots.map((slot, idx) => (
                            <Grid item xs={4} key={idx}>
                              <Paper
                                onClick={() => handleBooking(vet, slot)}
                                elevation={0}
                                sx={{
                                  p: 1.5,
                                  textAlign: "center",
                                  cursor: "pointer",
                                  border: "1px solid #cfd8dc",
                                  borderRadius: 2,
                                  bgcolor: "white",
                                  transition: "all 0.2s",
                                  "&:hover": {
                                    borderColor: "#1976d2",
                                    bgcolor: "#e3f2fd",
                                    transform: "scale(1.02)",
                                  },
                                }}
                              >
                                <Typography
                                  variant="caption"
                                  display="block"
                                  color="text.secondary"
                                  sx={{
                                    textTransform: "uppercase",
                                    fontSize: "0.7rem",
                                  }}
                                >
                                  {slot.displayDay}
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
                          ))
                        ) : (
                          <Typography
                            variant="caption"
                            sx={{ pl: 2, fontStyle: "italic" }}
                          >
                            -
                          </Typography>
                        )}
                      </Grid>

                      <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        sx={{
                          mt: 3,
                          py: 1.2,
                          fontWeight: "bold",
                          borderRadius: 2,
                          textTransform: "none",
                          boxShadow: "none",
                        }}
                        onClick={() => handleOpenSlots(vet)}
                      >
                        Εμφάνιση όλων
                      </Button>
                    </Box>
                  </Box>
                </Card>
              ))
            )}
          </Stack>
        )}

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
              {selectedVetForReviews?.reviewsList &&
              selectedVetForReviews.reviewsList.length > 0 ? (
                selectedVetForReviews.reviewsList.map((rev) => (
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
                              {rev.dateFormatted}
                            </Typography>
                            <Typography variant="body2" color="text.primary">
                              "{rev.text}"
                            </Typography>
                            {rev.reply && (
                              <Typography
                                variant="caption"
                                display="block"
                                sx={{
                                  mt: 1,
                                  p: 1,
                                  bgcolor: "#f5f5f5",
                                  borderLeft: "3px solid #1976d2",
                                }}
                              >
                                <strong>Απάντηση Ιατρού:</strong> {rev.reply}
                              </Typography>
                            )}
                          </>
                        }
                      />
                    </ListItem>
                    <Divider component="li" />
                  </React.Fragment>
                ))
              ) : (
                <Typography
                  sx={{ p: 2, fontStyle: "italic", color: "text.secondary" }}
                >
                  Δεν υπάρχουν αξιολογήσεις ακόμα.
                </Typography>
              )}
            </List>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setReviewsOpen(false)}>Κλείσιμο</Button>
          </DialogActions>
        </Dialog>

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
            {selectedVetForSlots?.fullSchedule?.length > 0 ? (
              <Grid container spacing={2}>
                {selectedVetForSlots.fullSchedule.map((dayGroup, index) => (
                  <Grid item xs={12} sm={6} md={3} key={index}>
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
                        {dayGroup.dateLabel}
                      </Typography>
                      {dayGroup.slots.length > 0 ? (
                        <Stack spacing={1}>
                          {dayGroup.slots.map((slot, idx) => (
                            <Chip
                              key={idx}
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
                ))}
              </Grid>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 6,
                  color: "text.secondary",
                }}
              >
                <EventBusyIcon sx={{ fontSize: 60, mb: 2, opacity: 0.5 }} />
                <Typography variant="h6">
                  Δεν υπάρχουν διαθέσιμες ώρες
                </Typography>
                <Typography variant="body2">
                  Ο γιατρός δεν έχει καταχωρήσει πρόγραμμα για τις επόμενες 30
                  ημέρες.
                </Typography>
              </Box>
            )}
          </DialogContent>
        </Dialog>
      </Container>
    </Box>
  );
};

export default FindVet;
