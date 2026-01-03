import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Card,
  Avatar,
  Rating,
  TextField,
  MenuItem,
  IconButton,
  Divider,
  Snackbar,
  Alert,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import FlagIcon from "@mui/icons-material/Flag";
import Navigation from "../../components/Navigation";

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
  {
    id: 3,
    author: "Λουκάς Παύλου",
    date: new Date("2025-08-12"),
    rating: 4,
    comment:
      "Καλή εξυπηρέτηση, αλλά θα ήθελα περισσότερη καθαριότητα στο χώρο αναμονής.",
    avatar: "Λ",
  },
];

const VetReviews = () => {
  const [filter, setFilter] = useState("newest");
  const [draftReplies, setDraftReplies] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);

  // --- ACTIONS ---
  const handleReply = (reviewId, text) => {
    console.log("Reply sent:", reviewId, text);
    setSuccessOpen(true);
    setDraftReplies({ ...draftReplies, [reviewId]: "" });
  };

  const handleReport = (reviewId) => {
    console.log("Reported review:", reviewId);
    setSuccessOpen(true);
  };

  // --- SORTING ---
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

  // --- STATS ---
  const averageRating =
    reviewsList.length > 0
      ? (
          reviewsList.reduce((sum, r) => sum + r.rating, 0) / reviewsList.length
        ).toFixed(1)
      : "0.0";

  return (
    <Box>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/vet"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Κτηνίατρος", path: "/vet" },
          { label: "Αξιολογήσεις" },
        ]}
      />

      {/* TITLE */}
      <Typography variant="h2" sx={{ mb: 1 }}>
        Αξιολογήσεις Ιδιοκτητών
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Μόνο από επιβεβαιωμένα ραντεβού
      </Typography>

      {/* MAIN CONTENT WRAPPER (Paper) */}
      <Paper sx={{ p: 3 }}>
        {/* TOOLBAR: Stats & Filter */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 4 }}
        >
          {/* Stats moved here from the old Sidebar */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="h6" color="text.secondary">
              Σύνολο: {reviewsList.length}
            </Typography>
            {reviewsList.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  bgcolor: "#f5f5f5",
                  px: 2,
                  py: 0.5,
                  borderRadius: 2,
                }}
              >
                <Typography fontWeight="bold">Μ.Ο. {averageRating}</Typography>
                <Rating
                  value={parseFloat(averageRating)}
                  readOnly
                  size="small"
                  precision={0.5}
                />
              </Box>
            )}
          </Box>

          {/* Filter */}
          <TextField
            select
            size="small"
            label="Ταξινόμηση"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 200 }}
          >
            <MenuItem value="newest">Νεότερες</MenuItem>
            <MenuItem value="oldest">Παλαιότερες</MenuItem>
            <MenuItem value="highest">Υψηλότερη βαθμολογία</MenuItem>
            <MenuItem value="lowest">Χαμηλότερη βαθμολογία</MenuItem>
          </TextField>
        </Stack>

        {/* REVIEWS LIST */}
        <Stack spacing={3}>
          {sortedReviews.map((review) => (
            <Card
              key={review.id}
              variant="outlined"
              sx={{
                p: 3,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {/* HEADER: Avatar/Name & Report Button */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Avatar sx={{ bgcolor: "#1e2b5d", width: 48, height: 48 }}>
                    {review.avatar}
                  </Avatar>
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{ fontSize: "1.1rem", fontWeight: "bold" }}
                    >
                      {review.author}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="caption" color="text.secondary">
                        {review.date.toLocaleDateString("el-GR")}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <IconButton
                  color="error"
                  onClick={() => handleReport(review.id)}
                  title="Αναφορά αξιολόγησης"
                  size="small"
                >
                  <FlagIcon />
                </IconButton>
              </Box>

              {/* COMMENT */}
              <Typography sx={{ fontStyle: "italic", color: "#333", pl: 1 }}>
                "{review.comment}"
              </Typography>

              <Divider />

              {/* REPLY INPUT SECTION */}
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
                      onClick={() =>
                        handleReply(review.id, draftReplies[review.id])
                      }
                    >
                      <SendIcon />
                    </IconButton>
                  ),
                }}
                sx={{ mt: 1 }}
              />
            </Card>
          ))}
        </Stack>
      </Paper>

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
    </Box>
  );
};

export default VetReviews;
