import { Box, Typography, Stack } from "@mui/material";

const items = [
  "Δείτε όλα τα κατοικίδιά σας και αποκτήστε άμεση πρόσβαση στα βιβλιάρια υγείας και τα στοιχεία τους",
  "Παρακολουθήστε τα προγραμματισμένα ραντεβού σας και οργανώστε τις επισκέψεις στον κτηνίατρο",
  "Βρείτε διαθέσιμους κτηνιάτρους στην περιοχή σας και επιλέξτε αυτόν που ταιριάζει στις ανάγκες του κατοικιδίου σας",
  "Καταχωρίστε γρήγορα ένα νέο συμβάν ή ενημέρωση για το κατοικίδιό σας",
  "Δείτε όλες τις δηλώσεις που έχετε πραγματοποιήσει",
  "Βαθμολογήστε και αξιολογήστε τους κτηνιάτρους που συνεργαστήκατε",
];

export default function OwnerHome() {
  return (
    <Box sx={{ maxWidth: 1000, mx: "auto" }}>
      <Typography
        variant="h2"
        sx={{ mb: 6, lineHeight: 1.3 }}
      >
        Μία πλατφόρμα για όλες τις πληροφορίες για το κατοικίδιό σας
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 120px",
          gap: 6,
        }}
      >
        {/* TIMELINE */}
        <Box sx={{ position: "relative", pl: 4 }}>
          {/* Vertical line */}
          <Box
            sx={{
              position: "absolute",
              left: 8,
              top: 0,
              bottom: 0,
              width: 4,
              bgcolor: "primary.main",
              borderRadius: 2,
            }}
          />

          <Stack spacing={6}>
            {items.map((text, index) => (
              <Box key={index} sx={{ position: "relative", pl: 4 }}>
                {/* Dot */}
                <Box
                  sx={{
                    position: "absolute",
                    left: -2,
                    top: 6,
                    width: 18,
                    height: 18,
                    bgcolor: "primary.main",
                    borderRadius: "50%",
                  }}
                />

                <Typography sx={{ lineHeight: 1.6 }}>
                  {text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* ICON COLUMN (kept empty, same as original behavior) */}
        <Stack spacing={6} alignItems="center" />
      </Box>
    </Box>
  );
}
