import React, { useState } from "react";
import {
  Container,
  Grid,
  Typography,
  Card,
  Box,
  Rating,
  Avatar,
  Stack,
  Button,
  Divider,
  TextField,
  IconButton,
  Snackbar,
  Alert,
  MenuItem,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import FlagIcon from "@mui/icons-material/Flag";

// --- MOCK DATA ---
const reviewsList = [
  {
    id: 1,
    author: "Μαρία Γεωργίου",
    date: new Date("2025-10-10"),
    rating: 5,
    comment:
      "Εξαιρετικός γιατρός! Ο Ρεξ έγινε καλά αμέσως. Πολύ καθαρό ιατρείο.",
    avatar: "Μ",
  },
  {
    id: 2,
    author: "Γιάννης Παπαδόπουλος",
    date: new Date("2025-09-25"),
    rating: 3,
    comment: "Πολύ καλός επαγγελματίας, αλλά υπήρχε καθυστέρηση στο ραντεβού.",
    avatar: "Γ",
  },
];

const VetReviews = () => {
  const [filter, setFilter] = useState("newest");
  const [draftReplies, setDraftReplies] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);

  const handleReply = (reviewId, text) => {
    console.log("Reply sent:", reviewId, text);
    setSuccessOpen(true);
  };

  const handleReport = (reviewId) => {
    console.log("Reported review:", reviewId);
    setSuccessOpen(true);
  };

  const sortedReviews = [...reviewsList].sort((a, b) => {
    switch (filter) {
      case "oldest":
        return a.date - b.date;
      case "highest":
        return b.rating - a.rating;
      case "lowest":
        return a.rating - b.rating;
      default:
        return b.date - a.date;
    }
  });

  const averageRating =
    reviewsList.reduce((sum, r) => sum + r.rating, 0) / reviewsList.length;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      {/* HEADER */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">
          Αξιολογήσεις Ιδιοκτητών
        </Typography>
        <Typography color="text.secondary">
          Μόνο από επιβεβαιωμένα ραντεβού
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* LEFT: SUMMARY */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="bold">
              Συνολική Βαθμολογία
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
              <Typography variant="h2" fontWeight="bold">
                {averageRating.toFixed(1)}
              </Typography>
              <Typography sx={{ ml: 1 }}>/ 5</Typography>
            </Box>

            <Rating value={averageRating} readOnly precision={0.5} />

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {reviewsList.length} αξιολογήσεις
            </Typography>
          </Card>
        </Grid>

        {/* RIGHT: REVIEWS */}
        <Grid item xs={12} md={8}>
          {/* FILTER */}
          <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
            <TextField
              select
              size="small"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              label="Ταξινόμηση"
            >
              <MenuItem value="newest">Νεότερες</MenuItem>
              <MenuItem value="oldest">Παλαιότερες</MenuItem>
              <MenuItem value="highest">Υψηλότερη βαθμολογία</MenuItem>
              <MenuItem value="lowest">Χαμηλότερη βαθμολογία</MenuItem>
            </TextField>
          </Box>

          <Stack spacing={3}>
            {sortedReviews.map((review) => (
              <Card key={review.id} sx={{ p: 3, borderRadius: 2 }}>
                {/* HEADER */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Avatar>{review.avatar}</Avatar>
                    <Box>
                      <Typography fontWeight="bold">{review.author}</Typography>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="caption" color="text.secondary">
                        {review.date.toLocaleDateString("el-GR")}
                      </Typography>
                    </Box>
                  </Box>

                  <IconButton
                    color="error"
                    onClick={() => handleReport(review.id)}
                  >
                    <FlagIcon />
                  </IconButton>
                </Box>

                {/* COMMENT */}
                <Typography sx={{ mt: 2, fontStyle: "italic", color: "#555" }}>
                  "{review.comment}"
                </Typography>

                <Divider sx={{ my: 2 }} />

                {/* REPLY */}
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Γράψτε απάντηση ως κτηνίατρος..."
                  value={draftReplies[review.id] || ""}
                  onChange={(e) =>
                    setDraftReplies({
                      ...draftReplies,
                      [review.id]: e.target.value,
                    })
                  }
                  InputProps={{
                    endAdornment: (
                      <IconButton
                        color="primary"
                        disabled={!draftReplies[review.id]}
                        onClick={() => {
                          handleReply(review.id, draftReplies[review.id]);
                          setDraftReplies({
                            ...draftReplies,
                            [review.id]: "",
                          });
                        }}
                      >
                        <SendIcon />
                      </IconButton>
                    ),
                  }}
                />
              </Card>
            ))}
          </Stack>
        </Grid>
      </Grid>

      {/* SUCCESS FEEDBACK */}
      <Snackbar
        open={successOpen}
        autoHideDuration={2500}
        onClose={() => setSuccessOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          Η ενέργεια ολοκληρώθηκε με επιτυχία
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default VetReviews;
