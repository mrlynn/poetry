import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function PoemsNotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 10, sm: 16 } }}>
      <Stack spacing={3}>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            fontFamily: "var(--font-fraunces), Georgia, serif",
            fontSize: { xs: "2rem", sm: "2.5rem" },
          }}
        >
          This poem isn&apos;t here
        </Typography>

        <Typography sx={{ color: "text.secondary", lineHeight: 1.75 }}>
          It may have been renamed, or it is one of the pieces that stays
          behind a password.
        </Typography>

        <Link href="/" underline="hover" sx={{ color: "primary.main" }}>
          ← Back to all poems
        </Link>
      </Stack>
    </Container>
  );
}
