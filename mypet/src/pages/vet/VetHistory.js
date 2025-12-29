import { useState } from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Button,
  MenuItem,
  TextField,
  Stack,
  Paper,
  Tabs,
  Tab,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function VetHistory() {
  const [pet, setPet] = useState("rex");
  const [tab, setTab] = useState(0);

  // dummy data
  const visits = [
    { date: "01/07/2023", desc: "Εξέταση", vet: "Ανδρέας Παπαδόπουλος" },
    { date: "15/03/2023", desc: "Επανέλεγχος", vet: "Ανδρέας Παπαδόπουλος" },
  ];

  const procedures = [
    { date: "10/11/2022", desc: "Εμβολιασμός", vet: "Ανδρέας Παπαδόπουλος" },
    { date: "05/06/2022", desc: "Στείρωση", vet: "Ανδρέας Παπαδόπουλος" },
  ];

  const rows = tab === 0 ? visits : procedures;

  return (
    <Box sx={{ maxWidth: 1100 }}>
      {/* TOP */}
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant="outlined"
          size="small"
          component={RouterLink}
          to="/vet"
        >
          ← Επιστροφή
        </Button>

        <Breadcrumbs sx={{ fontSize: "0.85rem" }}>
          <Link component={RouterLink} to="/" underline="hover">
            Αρχική
          </Link>
          <Typography color="text.secondary">Κτηνίατρος</Typography>
          <Typography fontWeight={600}>Ιστορικό</Typography>
        </Breadcrumbs>
      </Stack>

      <Typography variant="h2" sx={{ mb: 3 }}>
        Ιστορικά
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={3}>
          {/* PET SELECTION */}
          <TextField
            select
            label="Επιλογή κατοικιδίου"
            value={pet}
            onChange={(e) => setPet(e.target.value)}
            sx={{ maxWidth: 300 }}
          >
            <MenuItem value="rex">Ρεξ (111522029000)</MenuItem>
            <MenuItem value="luna">Λούνα (9988776655)</MenuItem>
          </TextField>

          {/* ACTION BUTTONS */}
          <Stack direction="row" spacing={2}>
            <Button variant="contained" color="secondary">
              Εκτύπωση βιβλιαρίου υγείας
            </Button>
            <Button variant="outlined">Αποθήκευση ως PDF</Button>
            <Button variant="outlined">Αποστολή στον ιδιοκτήτη</Button>
          </Stack>

          {/* TABS */}
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            textColor="primary"
            indicatorColor="primary"
          >
            <Tab label="Επισκέψεις" />
            <Tab label="Ιστορικό πράξεων" />
          </Tabs>

          {/* TABLE */}
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Ημερομηνία</TableCell>
                <TableCell>Περιγραφή</TableCell>
                <TableCell>Κτηνίατρος</TableCell>
                <TableCell align="right"> </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((row, i) => (
                <TableRow key={i}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.desc}</TableCell>
                  <TableCell>{row.vet}</TableCell>
                  <TableCell align="right">
                    <Button size="small" variant="outlined">
                      Λεπτομέρειες
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      </Paper>
    </Box>
  );
}
