import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Breadcrumbs,
  Link,
  Card,
  CardContent,
  Stack,
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const API_BASE = "http://localhost:5000/users";

export default function VetProfile() {
  const userId = localStorage.getItem("userId");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!userId) {
      setError(true);
      setLoading(false);
      return;
    }

    fetch(`${API_BASE}/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.role !== "vet") {
          throw new Error();
        }
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [userId]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !user) {
    return (
      <Alert severity="error">
        Αδυναμία φόρτωσης στοιχείων κτηνιάτρου
      </Alert>
    );
  }

  const fullName = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
  const clinicAddress = `${user.clinicAddress ?? ""}, ${user.clinicCity ?? ""}, ${user.clinicCountry ?? ""} ${user.clinicZip ?? ""}`;

  return (
    <Box sx={{ maxWidth: 1100 }}>
      {/* TOP BAR */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Breadcrumbs sx={{ fontSize: "0.85rem" }}>
          <Link component={RouterLink} to="/" underline="hover">
            Αρχική
          </Link>
          <Typography color="text.secondary">Κτηνίατρος</Typography>
          <Typography fontWeight={600}>Προφίλ</Typography>
        </Breadcrumbs>

        <Button variant="contained" color="error">
          Διαγραφή λογαριασμού
        </Button>
      </Stack>

      {/* TITLE */}
      <Typography variant="h2" sx={{ mb: 1 }}>
        Προφίλ
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Στοιχεία κτηνιάτρου
      </Typography>

      {/* CONTENT */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
        {/* ACCOUNT */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Στοιχεία λογαριασμού
            </Typography>

            <Stack spacing={2}>
              <Field label="Ονοματεπώνυμο" value={fullName || "—"} />
              <Field label="Email" value={user.email || "—"} />
              <Field label="Χρόνια εμπειρίας" value={user.experienceYears || "—"} />
              <Field label="ΑΦΜ" value={user.afm || "—"} />
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Button variant="contained">Επεξεργασία</Button>
          </CardContent>
        </Card>

        {/* CLINIC */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Στοιχεία ιατρείου
            </Typography>

            <Stack spacing={2}>
              <Field label="Διεύθυνση ιατρείου" value={clinicAddress || "—"} />
              <Field label="Τηλέφωνο εργασίας" value={user.workPhone || "—"} />
              <Field label="Προσωπικό τηλέφωνο" value={user.personalPhone || "—"} />
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Button variant="contained">Επεξεργασία</Button>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}

function Field({ label, value }) {
  return (
    <Box
      sx={{
        bgcolor: "#ead7d7",
        px: 2,
        py: 1.2,
        borderRadius: 1,
      }}
    >
      <Typography variant="caption" fontWeight={600}>
        {label}
      </Typography>
      <Typography>{value}</Typography>
    </Box>
  );
}
