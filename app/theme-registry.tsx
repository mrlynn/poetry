"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import type { ReactNode } from "react";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#c9a86a" },
    secondary: { main: "#7a9cc9" },
    background: { default: "#0e0d12", paper: "#17161d" },
    text: {
      primary: "#f2ede4",
      secondary: "#a8a29b",
    },
    divider: "rgba(201, 168, 106, 0.16)",
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Arial, Helvetica, sans-serif",
    h1: {
      fontWeight: 500,
      letterSpacing: "-0.03em",
      lineHeight: 1.1,
    },
    h2: {
      fontWeight: 500,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontWeight: 500,
      letterSpacing: "-0.02em",
    },
    subtitle1: {
      letterSpacing: "0.14em",
      textTransform: "uppercase",
    },
    body1: {
      // Generous leading for poem lines.
      lineHeight: 1.75,
    },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          WebkitFontSmoothing: "antialiased",
        },
      },
    },
  },
});

export default function MuiRegistryProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
