import { Box, Typography, Stack } from "@mui/material";

const items = [
  "Καταχωρίστε εύκολα και γρήγορα ένα νέο κατοικίδιο στον ιδιοκτήτη του",
  "Καταγράψτε και διαχειριστείτε ιατρικές πράξεις όπως εμβολιασμοί και χειρουργεία",
  "Δείτε ή εκτυπώστε το ιστορικό των κατοικιδίων",
  "Δηλώστε σημαντικά συμβάντα όπως υιοθεσία και μεταβίβαση",
  "Δηλώστε και επεξεργαστείτε τη διαθεσιμότητά σας σε μέρες και ώρες",
  "Δείτε τα προγραμματισμένα ραντεβού σας",
  "Δείτε πώς σας αξιολογούν οι ιδιοκτήτες κατοικιδίων",
];

export default function VetHome() {
  return (
    <Box sx={{ maxWidth: 1000, mx: "auto" }}>
      <Typography variant="h2" sx={{ mb: 10, mt: 6 }}>
        Μία πλατφόρμα για όλες τις υποχρεώσεις σας ως κτηνίατρος
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 120px",
          gap: 1,
        }}
      >
        {/* TIMELINE */}
        <Box sx={{ position: "relative", pl: 4 , mb: 6 }}>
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
                    top: 12,
                    width: 12,
                    height: 12,
                    bgcolor: "primary.main",
                    borderRadius: "50%",
                  }}
                />

                <Typography sx={{ lineHeight: 1.6, fontSize: 22 }}>
                  {text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* ICON COLUMN (kept empty like original) */}
        <Stack
          spacing={6}
          alignItems="center"
          sx={{ fontSize: "2rem", color: "text.secondary" }}
        />
      </Box>
    </Box>
  );
}
