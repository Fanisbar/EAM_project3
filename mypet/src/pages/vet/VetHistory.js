import { useState, useEffect } from "react";
import {
  Box,
  Typography,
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
  Avatar,
} from "@mui/material";
import Navigation from "../../components/Navigation";

const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("el-GR");
};

export default function VetHistory() {
  const vetId = localStorage.getItem("userId");

  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState("");
  const [tab, setTab] = useState(0);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/pets?vetId=${vetId}`)
      .then((res) => res.json())
      .then((data) => {
        setPets(data);
        if (data.length > 0) {
          setSelectedPet(data[0].id);
        }
      });
  }, [vetId]);

  useEffect(() => {
    if (!selectedPet) return;

    fetch(`http://localhost:5000/medical_records?petId=${selectedPet}`)
      .then((res) => res.json())
      .then((data) => setRecords(data));
  }, [selectedPet]);

  return (
    <Box>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/vet"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Κτηνίατρος", path: "/vet" },
          { label: "Ιστορικά ζώων" },
        ]}
      />

      <Typography variant="h2" sx={{ mb: 3 }}>
        Ιστορικά Κατοικιδίων
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={3}>
          <TextField
            select
            label="Επιλογή κατοικιδίου"
            value={selectedPet}
            onChange={(e) => setSelectedPet(e.target.value)}
            sx={{ maxWidth: 400 }}
          >
            {pets.map((pet) => (
              <MenuItem key={pet.id} value={pet.id}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Avatar
                    src={pet.image || ""}
                    sx={{ width: 36, height: 36 }}
                  >
                    {!pet.image && pet.name[0]}
                  </Avatar>
                  <Box>
                    <Typography fontWeight="bold">
                      {pet.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {pet.type} • {pet.microchip}
                    </Typography>
                  </Box>
                </Box>
              </MenuItem>
            ))}
          </TextField>

          <Stack direction="row" spacing={2}>
            <Button variant="contained" color="secondary">
              Εκτύπωση βιβλιαρίου υγείας
            </Button>
            <Button variant="outlined">
              Αποθήκευση ως PDF
            </Button>
            <Button variant="outlined">
              Αποστολή στον ιδιοκτήτη
            </Button>
          </Stack>

          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            textColor="primary"
            indicatorColor="primary"
          >
            <Tab label="Ιατρικές πράξεις" />
          </Tabs>

          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Ημερομηνία</TableCell>
                <TableCell>Τύπος</TableCell>
                <TableCell>Περιγραφή</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>

            <TableBody>
              {records.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4}>
                    <Typography color="text.secondary">
                      Δεν υπάρχουν καταγεγραμμένες πράξεις.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                records.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{formatDate(r.date)}</TableCell>
                    <TableCell>{r.type}</TableCell>
                    <TableCell>
                      {r.notes || r.description}
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="outlined">
                        Λεπτομέρειες
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Stack>
      </Paper>
    </Box>
  );
}
