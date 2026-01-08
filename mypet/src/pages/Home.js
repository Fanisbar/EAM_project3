import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
  Paper,
  Card,
  CardMedia,
  CardContent,
  Chip,
} from "@mui/material";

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
        bgcolor: theme.palette.background.paper,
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

      <Box sx={{ mt: "25px", mb: "16px", maxWidth: "600px" }}>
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
          Τα πάντα για το κατοικίδιό σας
        </Typography>
      </Box>

      <Box>
        <Typography
          variant="body1"
          sx={{
            fontSize: isMobile ? "18px" : "30px",
            fontWeight: 400,
            color: "#333333",
            marginBottom: "55px"
          }}
        >
          Online, γρήγορα, εύκολα!
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: isMobileLarge ? "column" : "row",
          justifyContent: "center",
          alignItems: "stretch",
          gap: "40px",
          width: "100%",
          mt: "100px",
          flexWrap: "wrap",
        }}
      >

        <Paper
          elevation={6}
          sx={{
            flex: 1,
            minWidth: "300px",
            maxWidth: "500px",
            borderRadius: "24px",
            overflow: "hidden",
            alignSelf: "flex-start",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            borderTop: `8px solid ${theme.palette.secondary.main}`,
            "&:hover": {
              transform: "translateY(-5px)",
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
              height: "100%",
              justifyContent: "flex-start"
            }}
          >            
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                mb: 3,
                color: "#333",
                textAlign: "center",
              }}
            >
              Βρήκατε χαμένο κατοικίδιο;
            </Typography>

            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 0.7, mt: 'auto' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#666', textAlign: 'center' }}>
                  Θέλετε να το υιοθετήσετε;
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
              <Typography variant="body2" sx={{ mt: 2, fontWeight: 600, color: '#666', textAlign: 'center' }}>
                  Κάποιος το ψάχνει
              </Typography>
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
              Δήλωση εύρεσης
              </Button>
            </Box>
          </Box>
        </Paper>

        <InfoCard
          icon={vetIcon}
          title="Είστε Κτηνίατρος;"
          navigate={navigate}
          accentColor={theme.palette.primary.main}
          items={[
            { text: 'Καταχώριση νέου κατοικιδίου', path: '/vet/register-pet' },
            { text: 'Διαχείριση ραντεβού', path: '/vet/appointments' },
            { text: 'Καταγραφή ιατρικών πράξεων', path: '/vet/procedures' }
          ]}
        />

        <InfoCard
          icon={ownerIcon}
          title="Είστε Ιδιοκτήτης;"
          navigate={navigate}
          accentColor="#FF9800"
          items={[
            { text: 'Πρόσβαση στο βιβλιάριο υγείας', path: '/owner/my_pets' },
            { text: 'Δήλωση απώλειας/εύρεσης', path: '/owner/reports/new' },
            { text: 'Αναζήτηση & αξιολόγηση κτηνιάτρου', path: '/owner/find_vets' }
          ]}
        />
      </Box>

      <Box sx={{ mt: "60px", textAlign: "center", width: "100%" }}>
        <Typography sx={{ fontSize: "18px", color: "#555", fontWeight: 500 }}>
          ...και άλλες διαθέσιμες υπηρεσίες για τη διαχείριση και την φροντίδα κατοικιδίων
        </Typography>
      </Box>

      <Box sx={{ width: "100%", mt: "100px" }}>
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
            Χαμένα Κατοικίδια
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

        <Box
          sx={{
            display: "flex",
            gap: "24px",
            overflowX: "auto",
            pb: "20px",
            px: "4px",
            scrollBehavior: "smooth",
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
                flex: "0 0 auto",
                borderRadius: "20px",
                boxShadow: "12px 12px 10px rgba(0,0,0,0.1)",
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                position: "relative",
                overflow: "visible",
                "&:hover": {
                  transform: "translateY(-16px)",
                  boxShadow: "10px 10px 10px rgba(0,0,0,0.15)",
                },
              }}
            >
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
                    "&:hover": { transform: "scale(1.1)" },
                  }}
                />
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
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: 80,
                height: 80,
                borderRadius: "50%",
                bgcolor: theme.palette.other_buttons.main,
                color: "white",
                cursor: "pointer",
                flex: "0 0 auto",
                boxShadow: 3,
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: 6,
                  bgcolor: theme.palette.other_buttons.secondary,
                },
              }}
            >
              <ArrowForwardIcon />
            </Box>
            <Typography sx={{ fontWeight: 600 }}>Προβολή όλων</Typography>
          </Box>
        </Box>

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

const InfoCard = ({ icon, title, items, navigate, accentColor }) => {
  return (
    <Paper
      elevation={6}
      sx={{
        flex: 1,
        minWidth: "300px",
        maxWidth: "500px",
        borderRadius: "24px",
        overflow: "hidden",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        borderTop: `8px solid ${accentColor}`,
        "&:hover": {
          transform: "translateY(-5px)",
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
                bgcolor: "#f9f9f9",
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: `${accentColor}15`,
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

export default Home;
