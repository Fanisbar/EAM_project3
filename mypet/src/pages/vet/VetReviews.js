import React from "react";
import {
  Container,
  Grid,
  Typography,
  Card,
  Box,
  LinearProgress,
  Rating,
  Avatar,
  Stack,
  Button,
  Divider,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import Navigation from "../../components/Navigation";

// --- MOCK DATA ---
const reviewsList = [
  {
    id: 1,
    author: "Μαρία Γεωργίου",
    date: "10 Οκτωβρίου 2025",
    rating: 5,
    comment:
      "Εξαιρετικός γιατρός! Ο Ρεξ έγινε καλά αμέσως. Πολύ καθαρό ιατρείο.",
    avatar: "M",
  },
  {
    id: 2,
    author: "Γιάννης Παπαδόπουλος",
    date: "25 Σεπτεμβρίου 2025",
    rating: 4,
    comment:
      "Πολύ καλός επαγγελματίας, αλλά υπήρχε μια μικρή καθυστέρηση στο ραντεβού.",
    avatar: "Γ",
  },
];

// Component για μπάρα βαθμολογίας (π.χ. Καθαριότητα, Εξυπηρέτηση)
const RatingBar = ({ label, value }) => (
  <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
    <Typography variant="body2" sx={{ minWidth: 100, fontWeight: "bold" }}>
      {label}
    </Typography>
    <Box sx={{ width: "100%", mr: 1 }}>
      <LinearProgress
        variant="determinate"
        value={value * 10} // Convert 0-10 scale to 0-100%
        sx={{
          height: 10,
          borderRadius: 5,
          bgcolor: "#e0e0e0",
          "& .MuiLinearProgress-bar": {
            bgcolor: value >= 8 ? "#3bb54a" : "#f57c00",
          },
        }}
      />
    </Box>
    <Typography variant="body2" color="text.secondary">
      {value}
    </Typography>
  </Box>
);

const VetReviews = () => {
  return (
    <div>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/vet"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Κτηνίατρος", path: "/vet" },
          { label: "Αξιολογήσεις" },
        ]}
      />
      <Typography variant="h2" sx={{ mb: 3 }}>
        Αξιολογήσεις από Ιδιοκτήτες
      </Typography>

      <Grid container spacing={4} sx={{paddingLeft: "5px"}}>
        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ p: 3, borderRadius: 3, bgcolor: "#fff" }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Συνολική Βαθμολογία
            </Typography>

            <Box sx={{ display: "flex", alignItems: "baseline", mb: 2 }}>
              <Typography variant="h2" fontWeight="900" color="primary.main">
                9.9
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ ml: 1 }}>
                / 10
              </Typography>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Από <strong>10 αξιολογήσεις</strong>
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {/* Κατηγορίες */}
            <RatingBar label="Εξυπηρέτηση" value={10.0} />
            <RatingBar label="Καθαριότητα" value={9.8} />
            <RatingBar label="Τεχνογνωσία" value={9.9} />
            <RatingBar label="Χρόνος" value={9.0} />
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
            Πρόσφατα Σχόλια
          </Typography>

          <Stack spacing={3}>
            {reviewsList.map((review) => (
              <Card
                key={review.id}
                elevation={2}
                sx={{ p: 3, borderRadius: 2 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Avatar sx={{ bgcolor: "#1e2b5d" }}>{review.avatar}</Avatar>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {review.author}
                      </Typography>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Rating value={review.rating} readOnly size="small" />
                        <Typography variant="caption" color="text.secondary">
                          {review.date}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Button size="small" variant="text">
                    Αναφορά
                  </Button>
                </Box>

                <Typography
                  variant="body1"
                  sx={{ mt: 2, fontStyle: "italic", color: "#555" }}
                >
                  "{review.comment}"
                </Typography>

                <Box
                  sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}
                >
                  <Button variant="outlined" size="small">
                    Απάντηση
                  </Button>
                </Box>
              </Card>
            ))}
          </Stack>
        </Grid>
      </Grid>
    </div>
  );
};

export default VetReviews;
