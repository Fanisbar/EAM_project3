import React, { useState, useEffect, useCallback, useMemo } from "react";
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
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ForumIcon from "@mui/icons-material/Forum";
import Navigation from "../../components/Navigation";

export default function OwnerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("newest");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);

  const user = useMemo(() => JSON.parse(localStorage.getItem("user")), []);
  const userId = user ? user.id : null;

  // 2. FETCH DATA
  const fetchReviews = useCallback(async () => {
    if (!userId) return;

    try {
      const res = await fetch(
        `http://localhost:5000/reviews?ownerId=${userId}`
      );
      const data = await res.json();

      const enrichedReviews = await Promise.all(
        data.map(async (review) => {
          let vetName = "Άγνωστος Γιατρός";
          let vetImage = "";

          try {
            const vetRes = await fetch(
              `http://localhost:5000/users/${review.vetId}`
            );
            if (vetRes.ok) {
              const vetData = await vetRes.json();
              vetName = `${vetData.firstName} ${vetData.lastName}`;
              vetImage = vetData.image || "";
            }
          } catch (error) {
            console.error("Error fetching vet details:", error);
          }

          return {
            ...review,
            vetName,
            vetImage,
            dateObj: new Date(review.date),
          };
        })
      );

      setReviews(enrichedReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  // --- ACTIONS ---
  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await fetch(`http://localhost:5000/reviews/${selectedId}`, {
        method: "DELETE",
      });
      setReviews((prev) => prev.filter((r) => r.id !== selectedId));
      setSuccessOpen(true);
    } catch (error) {
      console.error("Error deleting review:", error);
    } finally {
      setConfirmOpen(false);
      setSelectedId(null);
    }
  };

  // --- SORTING ---
  const sortedReviews = useMemo(() => {
    return [...reviews].sort((a, b) => {
      switch (filter) {
        case "oldest":
          return a.dateObj - b.dateObj;
        case "highest":
          return b.rating - a.rating;
        case "lowest":
          return a.rating - b.rating;
        default:
          return b.dateObj - a.dateObj;
      }
    });
  }, [reviews, filter]);

  const averageRating = useMemo(() => {
    return reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length
        ).toFixed(1)
      : "0.0";
  }, [reviews]);

  if (!user) {
    return (
      <Box p={3}>
        <Typography>Παρακαλώ συνδεθείτε.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/owner"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Ιδιοκτήτης", path: "/owner" },
          { label: "Αξιολογήσεις" },
        ]}
      />

      <Typography variant="h2" sx={{ mb: 3 }}>
        Οι Αξιολογήσεις Μου
      </Typography>

      <Paper sx={{ p: 3 }}>
        {/* HEADER TOOLBAR */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 4 }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="h6" color="text.secondary">
              Σύνολο: {reviews.length}
            </Typography>
            {reviews.length > 0 && (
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

        {/* REVIEW LIST */}
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Stack spacing={3}>
            {sortedReviews.length === 0 ? (
              <Typography align="center" color="text.secondary" sx={{ py: 5 }}>
                Δεν έχετε αφήσει καμία αξιολόγηση ακόμα.
              </Typography>
            ) : (
              sortedReviews.map((review) => (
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
                  {/* HEADER ROW */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <Avatar
                        src={review.vetImage}
                        alt={review.vetName}
                        sx={{ bgcolor: "#1e2b5d", width: 48, height: 48 }}
                      >
                        {review.vetName.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontSize: "1.1rem", fontWeight: "bold" }}
                        >
                          {review.vetName}
                        </Typography>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Rating
                            value={Number(review.rating)}
                            readOnly
                            size="small"
                          />
                          <Typography variant="caption" color="text.secondary">
                            {review.dateObj.toLocaleDateString("el-GR")}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                    <IconButton
                      color="error"
                      onClick={() => handleDeleteClick(review.id)}
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>

                  <Typography
                    sx={{ fontStyle: "italic", color: "#333", pl: 1 }}
                  >
                    "{review.comment}"
                  </Typography>

                  {/* REPLY SECTION */}
                  <Divider />
                  <Box
                    sx={{
                      display: "flex",
                      gap: 2,
                      alignItems: "flex-start",
                      pt: 1,
                    }}
                  >
                    <ForumIcon color="action" sx={{ mt: 0.5 }} />
                    <Box sx={{ width: "100%" }}>
                      {review.reply ? (
                        <>
                          <Typography
                            variant="caption"
                            fontWeight="bold"
                            color="primary"
                          >
                            Απάντηση Κτηνιάτρου:
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.5 }}>
                            {review.reply}
                          </Typography>
                        </>
                      ) : (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontStyle: "italic", mt: 0.5 }}
                        >
                          Δεν υπάρχει απάντηση ακόμα.
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </Card>
              ))
            )}
          </Stack>
        )}
      </Paper>

      {/* DIALOGS */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle color="error">Διαγραφή Αξιολόγησης</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Είστε σίγουροι ότι θέλετε να διαγράψετε οριστικά την αξιολόγηση;
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Ακύρωση</Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleConfirmDelete}
          >
            Διαγραφή
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={successOpen}
        autoHideDuration={2500}
        onClose={() => setSuccessOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          Η αξιολόγηση διαγράφηκε.
        </Alert>
      </Snackbar>
    </Box>
  );
}
