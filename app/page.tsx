import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import PoemCard from "./poems/poem-card";
import { createTheme } from "@mui/material/styles";
import { getPoems } from "@/lib/data";

// Defined here so the rule below is a plain value rather than a callback
// passed from a Server Component into the client theme provider.
const { palette } = createTheme();
const ruleGradient = `linear-gradient(90deg, ${palette.primary.main} 0%, transparent 100%)`;

export default function Home() {
  const poems = getPoems();

  return (
    <Container maxWidth="md" sx={{ py: { xs: 8, sm: 12, md: 16 } }}>
      <Stack spacing={{ xs: 6, sm: 8 }}>
        <Stack spacing={2.5}>
          <Typography
            variant="subtitle1"
            sx={{ color: "primary.main", fontSize: 11 }}
          >
            Collected works
          </Typography>

          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontSize: { xs: "2.5rem", sm: "3.5rem" },
            }}
          >
            Poetry
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              maxWidth: 460,
              lineHeight: 1.75,
              fontSize: "1.05rem",
            }}
          >
            Quiet pieces about night, beginnings, and the space between them.
          </Typography>
        </Stack>

        <Box
          sx={{
            height: 1,
            background: ruleGradient,
            opacity: 0.35,
          }}
        />

        {poems.length === 0 ? (
          <Typography sx={{ color: "text.secondary" }}>
            No poems yet.
          </Typography>
        ) : (
          <Grid container spacing={{ xs: 2.5, sm: 3 }}>
            {poems.map((poem) => (
              <Grid key={poem.slug} size={{ xs: 12, sm: 6 }}>
                <PoemCard poem={poem} />
              </Grid>
            ))}
          </Grid>
        )}
      </Stack>
    </Container>
  );
}
