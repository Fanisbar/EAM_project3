import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  InputBase,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  useMediaQuery,
  Paper, // <--- Προσθήκη Paper για το εφέ καρτέλας
  Card,
  CardMedia,
  CardContent,
  Chip, // Για το ταμπελάκι "Χάθηκε"
  IconButton,
} from "@mui/material";

// Βεβαιώσου ότι τα paths για τις εικόνες είναι σωστά
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import vetIcon from "../media/vet_icon.png";
import ownerIcon from "../media/owner_icon.png";
import heroImage from "../media/home_hero_image2.png";
import GreenTick from "../components/GreenTick.js";
import Header from "../components/Header.js";

function Home() {
  const navigate = useNavigate();
  const theme = useTheme();

  const isTablet = useMediaQuery("(max-width:1024px)");
  const isMobileLarge = useMediaQuery("(max-width:900px)");
  const isMobile = useMediaQuery("(max-width:768px)");
  const isSmallMobile = useMediaQuery("(max-width:480px)");

  // Dummy data
  // Dummy data με εικόνες
  const dummyPets = [
    {
      id: 1,
      name: "Ρεξ",
      type: "Σκύλος",
      date: "11/11/2024",
      loc: "Ζωγράφου, Αθήνα",
      img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      name: "Μπιάνκα",
      type: "Γάτα",
      date: "03/06/2024",
      loc: "Αγ. Σοφία, Πάτρα",
      img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      name: "Μαξ",
      type: "Σκύλος",
      date: "26/03/2025",
      loc: "Εξαπλάτανος, Πέλλα",
      img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 4,
      name: "Μόκα",
      type: "Κουνέλι",
      date: "30/10/2025",
      loc: "Δαύλεια, Λιβαδειά",
      img: "https://images.unsplash.com/photo-1585110396067-4fa9d83b53f7?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 5,
      name: "Λούνα",
      type: "Σκύλος",
      date: "01/01/2026",
      loc: "Κυψέλη, Αθήνα",
      img: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        bgcolor: "#f4f6f8", // Ελαφρώς γκρι φόντο για να ξεχωρίζουν οι λευκές καρτέλες
        pt: "120px",
        px: isMobile ? "20px" : isTablet ? "40px" : "80px",
        pb: "120px",
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "100% auto",
        backgroundPosition: "center 76px",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        position: "relative",
        fontFamily: theme.typography.fontFamily,
      }}
    >
      <Header />

      {/*========== Titles ==========*/}
      <Box sx={{ mt: "16px", mb: "16px", maxWidth: "600px" }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: isSmallMobile
              ? "34px"
              : isMobile
              ? "40px"
              : isTablet
              ? "48px"
              : "70px",
            fontWeight: 750,
            color: "#000000",
            lineHeight: 1.15,
          }}
        >
          Τα πάντα για το κατοικίδιό σου
        </Typography>
      </Box>

      <Box>
        <Typography
          variant="body1"
          sx={{
            fontSize: isMobile ? "18px" : "30px",
            fontWeight: 400,
            color: "#333333",
          }}
        >
          Online, γρήγορα, εύκολα!
        </Typography>
      </Box>

      {/*================ Found Pet Card (Glassmorphism effect) ================*/}
      <Paper
        elevation={4}
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.90)",
          backdropFilter: "blur(12px)",
          borderRadius: "24px",
          padding: "32px 28px",
          mt: "40px",
          maxWidth: "400px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          border: "1px solid rgba(255,255,255,0.6)",
        }}
      >
        <Typography
          sx={{
            fontSize: "22px",
            fontWeight: 700,
            color: "#1a1a1a",
            textAlign: "center",
          }}
        >
          Βρήκες χαμένο κατοικίδιο;
        </Typography>

        <Button
          onClick={() => navigate("vet_search")}
          fullWidth
          sx={{
            bgcolor: theme.palette.secondary.main,
            color: "#ffffff",
            borderRadius: "12px",
            padding: "12px",
            fontSize: "16px",
            fontWeight: 600,
            textTransform: "none",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            "&:hover": { bgcolor: "#2e8b3b", transform: "translateY(-1px)" },
          }}
        >
          Αναζήτηση κτηνίατρου
        </Button>

        <Button
          onClick={() => navigate("/report_found")}
          fullWidth
          variant="outlined"
          sx={{
            border: `2px solid ${theme.palette.secondary.main}`,
            color: theme.palette.secondary.main,
            borderRadius: "12px",
            padding: "12px",
            fontSize: "16px",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": {
              bgcolor: "rgba(52, 164, 67, 0.08)",
              border: `2px solid ${theme.palette.secondary.main}`,
            },
          }}
        >
          Ενημέρωση ιδιοκτήτη
        </Button>
      </Paper>

      {/*================ INFO CARDS SECTION ================*/}
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobileLarge ? "column" : "row",
          justifyContent: "center", // Κεντράρισμα των καρτών
          alignItems: "stretch", // Ίδιο ύψος καρτών
          gap: "40px",
          width: "100%",
          mt: "100px",
          flexWrap: "wrap",
        }}
      >
        {/* --- Left Card: Vet --- */}
        <InfoCard
          icon={vetIcon}
          title="Είσαι Κτηνίατρος;"
          navigate={navigate}
          accentColor={theme.palette.primary.main} // Χρώμα θέματος (Πράσινο)
          items={[
            { text: "Δημιουργία Επαγγελματικού Προφίλ", path: "/register" },
            {
              text: "Καταγραφή Ασθενών (Microchip)",
              path: "/vet/register-pet",
            },
            { text: "Διαχείριση Ραντεβού Online", path: "/vet/appointments" },
            { text: "Ιστορικό Ιατρικών Πράξεων", path: "/vet/medical-records" },
            { text: "Δήλωση Διαθεσιμότητας", path: "/vet/availability" },
            { text: "Διαχείριση Συμβάντων", path: "/vet/reports" },
          ]}
        />

        {/* --- Right Card: Owner --- */}
        <InfoCard
          icon={ownerIcon}
          title="Είσαι Ιδιοκτήτης;"
          navigate={navigate}
          accentColor="#FF9800" // Πορτοκαλί για αντίθεση (ή βάλε secondary.main)
          items={[
            { text: "Ψηφιακό Βιβλιάριο Υγείας", path: "/owner/my_pets" },
            { text: "Online Κλείσιμο Ραντεβού", path: "/owner/appointments" },
            { text: "Ιστορικό Επισκέψεων", path: "/owner/history" },
            { text: "Δήλωση Απώλειας Κατοικιδίου", path: "/owner/reports/new" },
            { text: "Αναζήτηση Κτηνιάτρου", path: "/owner/find_vets" },
            { text: "Αξιολόγηση Υπηρεσιών", path: "/owner/reviews" },
          ]}
        />
      </Box>

      <Box sx={{ mt: "60px", textAlign: "center", width: "100%" }}>
        <Typography sx={{ fontSize: "18px", color: "#555", fontWeight: 500 }}>
          ...όλα τα εργαλεία για τη φροντίδα των ζώων, συγκεντρωμένα σε μία
          πλατφόρμα.
        </Typography>
      </Box>

      {/*================ Lost Pets Table Section ================*/}
      {/*================ Lost Pets Micro-Display (Carousel) ================*/}
      <Box sx={{ width: "100%", mt: "100px" }}>
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? "24px" : "32px",
              fontWeight: 700,
              color: "#333",
            }}
          >
            Απολεσθέντα Κατοικίδια <span style={{ color: "red" }}>• Live</span>
          </Typography>

          <Button
            onClick={() => navigate("/all_lost_pets")}
            endIcon={<ArrowForwardIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              fontSize: "16px",
              color: theme.palette.primary.main,
              display: isMobile ? "none" : "flex",
            }}
          >
            Προβολή όλων
          </Button>
        </Box>

        {/* Scrollable Container */}
        <Box
          sx={{
            display: "flex",
            gap: "24px",
            overflowX: "auto",
            pb: "20px", // Padding bottom για να φαίνεται η σκιά
            px: "4px", // Padding x για να μην κόβεται η σκιά στην αρχή
            scrollBehavior: "smooth",
            // Απόκρυψη scrollbar για πιο καθαρό look
            "&::-webkit-scrollbar": { display: "none" },
            "-ms-overflow-style": "none",
            "scrollbar-width": "none",
          }}
        >
          {dummyPets.map((pet) => (
            <Card
              key={pet.id}
              onClick={() => navigate("/lost_pet")}
              sx={{
                minWidth: "280px",
                maxWidth: "280px",
                flex: "0 0 auto", // Δεν συρρικνώνεται
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                position: "relative",
                overflow: "visible", // Για να φαίνονται τυχόν εφέ
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
                },
              }}
            >
              {/* Badge "ΧΑΘΗΚΕ" */}
              <Chip
                label="ΧΑΘΗΚΕ"
                sx={{
                  position: "absolute",
                  top: 15,
                  left: 15,
                  bgcolor: "#d32f2f",
                  color: "white",
                  fontWeight: "bold",
                  zIndex: 2,
                  boxShadow: "0 4px 10px rgba(211, 47, 47, 0.4)",
                }}
              />

              {/* Εικόνα */}
              <Box
                sx={{
                  position: "relative",
                  height: "200px",
                  width: "100%",
                  overflow: "hidden",
                  borderTopLeftRadius: "20px",
                  borderTopRightRadius: "20px",
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={pet.img}
                  alt={pet.name}
                  sx={{
                    transition: "transform 0.5s ease",
                    "&:hover": { transform: "scale(1.1)" }, // Zoom effect στην εικόνα
                  }}
                />
                {/* Gradient Overlay στο κάτω μέρος της εικόνας */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    height: "60px",
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
                  }}
                />
              </Box>

              {/* Στοιχεία */}
              <CardContent sx={{ p: 2.5 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 800, color: "#333" }}
                  >
                    {pet.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 600,
                      color: "#888",
                      bgcolor: "#f0f0f0",
                      px: 1,
                      py: 0.5,
                      borderRadius: "6px",
                    }}
                  >
                    {pet.type}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 1,
                    color: "#666",
                  }}
                >
                  <LocationOnIcon
                    sx={{ fontSize: 18, color: theme.palette.primary.main }}
                  />
                  <Typography variant="body2" noWrap>
                    {pet.loc}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "#666",
                  }}
                >
                  <CalendarTodayIcon
                    sx={{ fontSize: 18, color: theme.palette.primary.main }}
                  />
                  <Typography variant="body2">{pet.date}</Typography>
                </Box>
              </CardContent>
            </Card>
          ))}

          {/* Κάρτα "Δείτε περισσότερα" στο τέλος του scroll */}
          <Box
            onClick={() => navigate("/all_lost_pets")}
            sx={{
              minWidth: "150px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: theme.palette.primary.main,
              gap: 1,
            }}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: "50%",
                bgcolor: "rgba(59, 181, 74, 0.1)",
              }}
            >
              <ArrowForwardIcon />
            </Box>
            <Typography sx={{ fontWeight: 600 }}>Δείτε όλα</Typography>
          </Box>
        </Box>

        {/* Mobile Button (αν κρύφτηκε το πάνω) */}
        {isMobile && (
          <Button
            onClick={() => navigate("/all_lost_pets")}
            fullWidth
            variant="outlined"
            sx={{
              mt: 2,
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Προβολή όλων των αγγελιών
          </Button>
        )}
      </Box>
    </Box>
  );
}

// ============ ΝΕΟ COMPONENT ΚΑΡΤΕΛΑΣ ============
const InfoCard = ({ icon, title, items, navigate, accentColor }) => {
  return (
    <Paper
      elevation={6}
      sx={{
        flex: 1,
        minWidth: "300px",
        maxWidth: "500px",
        borderRadius: "24px",
        overflow: "hidden", // για να μην βγαίνει το hover έξω
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        borderTop: `8px solid ${accentColor}`, // Χρωματιστή γραμμή πάνω
        "&:hover": {
          transform: "translateY(-10px)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        },
      }}
    >
      <Box
        sx={{
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Icon & Title */}
        <Box
          component="img"
          src={icon}
          alt={title}
          sx={{ height: "90px", width: "auto", mb: 2 }}
        />
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            mb: 3,
            color: "#333",
            textAlign: "center",
          }}
        >
          {title}
        </Typography>

        {/* Items List */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {items.map((item, index) => (
            <Box
              key={index}
              onClick={() => navigate(item.path)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "12px 16px",
                borderRadius: "12px",
                cursor: "pointer",
                bgcolor: "#f9f9f9", // Απαλό γκρι για κάθε item
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: `${accentColor}15`, // Χρώμα με διαφάνεια (hex + alpha)
                  transform: "translateX(5px)",
                },
              }}
            >
              <GreenTick />
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#444",
                }}
              >
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Paper>
  );
};

const tableCellStyle = {
  borderBottom: "1px solid rgba(255,255,255,0.2)",
  padding: "12px",
  textAlign: "center",
  fontSize: "15px",
  color: "white",
};

export default Home;
