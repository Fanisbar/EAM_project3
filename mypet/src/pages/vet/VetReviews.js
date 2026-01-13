import React, { useState, useEffect, useMemo } from "react";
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
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import FlagIcon from "@mui/icons-material/Flag";
import Navigation from "../../components/Navigation";

const VetReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("newest");
  const [draftReplies, setDraftReplies] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);

  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const fetchReviews = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:5000/reviews?vetId=${user.id}`
        );
        const data = await res.json();

        const enriched = await Promise.all(
          data.map(async (rev) => {
            let authorName = "Ανώνυμος";
            try {
              const ownerRes = await fetch(
                `http://localhost:5000/users/${rev.ownerId}`
              );
              if (ownerRes.ok) {
                const owner = await ownerRes.json();
                authorName = `${owner.firstName} ${owner.lastName}`;
              }
            } catch (e) {
              console.error("Failed to fetch owner details", e);
            }

            return { ...rev, author: authorName, dateObj: new Date(rev.date) };
          })
        );
        setReviews(enriched);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [user]);

  const handleReply = async (reviewId, text) => {
    try {
      await fetch(`http://localhost:5000/reviews/${reviewId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: text }),
      });

      setReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? { ...r, reply: text } : r))
      );
      setSuccessOpen(true);

      setDraftReplies((prev) => {
        const newState = { ...prev };
        delete newState[reviewId];
        return newState;
      });
    } catch (e) {
      console.error(e);
    }
  };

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
          return b.dateObj - a.dateObj; // newest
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
        backPath="/vet"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Κτηνίατρος", path: "/vet" },
          { label: "Αξιολογήσεις" },
        ]}
      />

      <Box sx={{ px: 3, pt: 2 }}>
        <Typography variant="h2" sx={{ mb: 1 }}>
          Αξιολογήσεις Ιδιοκτητών
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Δείτε τι λένε οι πελάτες για τις υπηρεσίες σας
        </Typography>
      </Box>

      <Paper sx={{ p: 3, mx: 3, mb: 5 }}>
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

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Stack spacing={3}>
            {sortedReviews.length === 0 ? (
              <Typography align="center" color="text.secondary" sx={{ py: 4 }}>
                Δεν υπάρχουν αξιολογήσεις ακόμα.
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
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                      <Avatar
                        sx={{ bgcolor: "#1e2b5d", width: 48, height: 48 }}
                      >
                        {review.author.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontSize: "1.1rem", fontWeight: "bold" }}
                        >
                          {review.author}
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
                    <IconButton color="error" title="Αναφορά">
                      <FlagIcon />
                    </IconButton>
                  </Box>

                  <Typography
                    sx={{ fontStyle: "italic", color: "#333", pl: 1 }}
                  >
                    "{review.comment}"
                  </Typography>

                  {review.reply ? (
                    <Box
                      sx={{
                        bgcolor: "#e3f2fd",
                        p: 2,
                        borderRadius: 2,
                        borderLeft: "4px solid #1976d2",
                        mt: 1,
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="primary"
                        fontWeight="bold"
                      >
                        Η ΑΠΑΝΤΗΣΗ ΣΑΣ:
                      </Typography>
                      <Typography variant="body2">{review.reply}</Typography>
                    </Box>
                  ) : (
                    <>
                      <Divider sx={{ my: 1 }} />
                      <TextField
                        fullWidth
                        size="small"
                        placeholder="Γράψτε την απάντησή σας..."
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
                    </>
                  )}
                </Card>
              ))
            )}
          </Stack>
        )}
      </Paper>

      <Snackbar
        open={successOpen}
        autoHideDuration={2500}
        onClose={() => setSuccessOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          Η απάντηση δημοσιεύτηκε επιτυχώς.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default VetReviews;
