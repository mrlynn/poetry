import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { formatDate, getPoem, getPoems, isProtected } from "@/lib/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Prerender a page for every public poem at build time. */
export function generateStaticParams() {
  return getPoems().map((poem) => ({ slug: poem.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const poem = getPoem(slug);

  if (!poem || isProtected(poem)) {
    return { title: "Poem" };
  }

  return {
    title: poem.title,
    description: poem.stanzas[0]?.join(" "),
  };
}

export default async function PoemPage({ params }: PageProps) {
  const { slug } = await params;
  const poem = getPoem(slug);

  // Protected poems are not part of the public listing.
  if (!poem || isProtected(poem)) {
    notFound();
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 8, sm: 12, md: 16 } }}>
      <Stack spacing={{ xs: 6, sm: 7 }}>
        <Stack spacing={3}>
          <Link
            href="/"
            color="secondary"
            underline="hover"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              width: "fit-content",
            }}
          >
            ← All poems
          </Link>

          <Stack spacing={2.25}>
            <Typography
              variant="subtitle1"
              component="time"
              dateTime={poem.date}
              sx={{ color: "text.secondary", fontSize: 11 }}
            >
              {formatDate(poem.date)}
            </Typography>

            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontSize: { xs: "2.5rem", sm: "3.25rem" },
              }}
            >
              {poem.title}
            </Typography>
          </Stack>
        </Stack>

        <Divider />

        {/* The poem itself: roomy leading, serif body, stanza gaps that breathe. */}
        <Box component="article">
          <Stack spacing={4}>
            {poem.stanzas.map((stanza, index) => (
              <Box key={index} component="p">
                {stanza.map((line) => (
                  <Typography
                    key={line}
                    component="span"
                    sx={{
                      display: "block",
                      fontFamily: "var(--font-fraunces), Georgia, serif",
                      fontSize: { xs: "1.2rem", sm: "1.4rem" },
                      lineHeight: 1.85,
                    }}
                  >
                    {line}
                  </Typography>
                ))}
              </Box>
            ))}
          </Stack>
        </Box>

        {poem.tags.length > 0 ? (
          <Stack
            direction="row"
            spacing={0.75}
            useFlexGap
            sx={{ flexWrap: "wrap" }}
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
        ) : null}
      </Stack>
    </Container>
  );
}
