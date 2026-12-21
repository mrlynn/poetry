import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { formatDate, getExcerpt, isProtected, type Poem } from "@/lib/data";

/**
 * One poem in the listing. The whole card is a link, with the anchor
 * rendered as the card's action area so the title stays a real heading.
 */
export default function PoemCard({ poem }: { poem: Poem }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: 1,
        borderColor: "divider",
        backgroundImage: "none",
        transition:
          "transform 260ms ease, box-shadow 260ms ease, border-color 260ms ease",
        "&:hover": {
          borderColor: "rgba(201, 168, 106, 0.42)",
          transform: "translateY(-3px)",
          boxShadow: "0 18px 40px -24px #c9a86a",
        },
      }}
    >
      <CardActionArea
        component={Link}
        href={`/poems/${poem.slug}`}
        underline="none"
        color="inherit"
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "stretch",
          "&:hover .poem-card-title": { color: "primary.main" },
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 3.5 }, width: "100%" }}>
          <Stack spacing={2.25} sx={{ height: "100%" }}>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <Typography
                variant="subtitle1"
                component="time"
                dateTime={poem.date}
                sx={{ fontSize: 11, color: "text.secondary" }}
              >
                {formatDate(poem.date)}
              </Typography>

              {isProtected(poem) ? (
                <Chip
                  size="small"
                  variant="outlined"
                  label="Password"
                  sx={{ height: 22, fontSize: 10, letterSpacing: "0.08em" }}
                />
              ) : null}
            </Stack>

            <Box>
              <Typography
                className="poem-card-title"
                variant="h3"
                component="h3"
                sx={{
                  fontFamily: "var(--font-fraunces), Georgia, serif",
                  fontSize: { xs: "1.5rem", sm: "1.75rem" },
                  lineHeight: 1.2,
                  transition: "color 220ms ease",
                }}
              >
                {poem.title}
              </Typography>

              <Typography
                component="span"
                sx={{
                  mt: 1.75,
                  display: "block",
                  color: "text.secondary",
                  lineHeight: 1.7,
                  fontSize: "0.95rem",
                  whiteSpace: "pre-line",
                }}
              >
                {getExcerpt(poem)}
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={0.75}
              useFlexGap
              sx={{ mt: "auto", pt: 0.5, flexWrap: "wrap" }}
            >
              {poem.tags.map((tag) => (
                <Chip
                  key={tag}
                  size="small"
                  variant="outlined"
                  label={tag}
                  sx={{
                    height: 24,
                    fontSize: 11,
                    letterSpacing: "0.06em",
                    borderColor: "divider",
                    color: "text.secondary",
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
