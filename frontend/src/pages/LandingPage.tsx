import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Chip from "@mui/material/Chip";
import { alpha, useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Link } from "react-router";

import { CatalogIcon, ChevronRightIcon } from "../components/icons";
import { OPERATIONS_AREAS, PRODUCT_NAME, STORE_AREAS, type Area } from "../routes";

function AreaCard({
  area,
  tone,
  row,
}: {
  area: Area;
  tone: "primary" | "secondary";
  row: boolean;
}) {
  const tile = (
    <Box
      aria-hidden
      sx={{
        flex: "none",
        width: 36,
        height: 36,
        borderRadius: 1,
        mb: row ? 0 : 1.5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: `${tone}.light`,
        color: `${tone}.main`,
      }}
    >
      <area.Icon fontSize="small" />
    </Box>
  );
  const text = (
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ fontWeight: 600, mb: row ? 0 : 0.5 }}>{area.cardTitle}</Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", fontSize: 13 }}>
        {area.cardText}
      </Typography>
    </Box>
  );
  return (
    <Card variant="outlined" sx={{ "&:hover": { borderColor: "primary.main" }, mb: row ? 1 : 0 }}>
      <CardActionArea
        component={Link}
        to={area.path}
        sx={{
          p: row ? 1.5 : 2,
          height: "100%",
          ...(row && { display: "flex", alignItems: "center", gap: 1.5, minHeight: 64 }),
        }}
      >
        {tile}
        {text}
        {row && <ChevronRightIcon sx={{ ml: "auto", color: "text.secondary" }} />}
      </CardActionArea>
    </Card>
  );
}

function grid(columns: number, wide: boolean) {
  if (!wide) return { mb: 3 };
  return {
    display: "grid",
    gap: 2,
    mb: 3,
    gridTemplateColumns: {
      md: "repeat(3, 1fr)",
      lg: `repeat(${String(columns)}, 1fr)`,
    },
  };
}

const sectionHeading = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  mb: 1.5,
  fontSize: 12,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "text.secondary",
} as const;

/** The page at "/": the way into every primary area. */
export function LandingPage() {
  const theme = useTheme();
  const wide = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });
  return (
    <>
      <Box sx={{ mb: { xs: 2, md: 3 } }}>
        <Typography variant="h1" sx={{ fontSize: 24, lineHeight: 1.25 }}>
          {PRODUCT_NAME}
        </Typography>
        <Typography sx={{ color: "text.secondary", mt: 0.5 }}>
          {wide
            ? "Start here — every area of the store and its operations is one click away."
            : "Start here — every area of the store is one tap away."}
        </Typography>
      </Box>
      <Card
        variant="outlined"
        sx={{
          p: { xs: 2, md: 3 },
          mb: 3,
          bgcolor: "primary.light",
          borderColor: (t) => alpha(t.palette.primary.main, 0.25),
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          gap: 3,
        }}
      >
        <Box sx={{ flex: 1 }}>
          {wide && (
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 600,
                color: "primary.main",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                mb: 0.75,
              }}
            >
              Welcome
            </Typography>
          )}
          <Typography sx={{ fontSize: wide ? 20 : 16, fontWeight: 600, mb: 0.75 }}>
            Find a pet, fill your cart and check out.
          </Typography>
          <Typography sx={{ color: "text.secondary", maxWidth: 620, mb: wide ? 0 : 1.5 }}>
            {wide
              ? "Browse as a guest and sign in when you are ready to order. Pages are available in English, 日本語 and 中文 — pick yours from the language menu."
              : "Browse as a guest and sign in when you are ready to order. Change language from the menu."}
          </Typography>
        </Box>
        <Button
          component={Link}
          to="/catalog"
          variant="contained"
          size={wide ? "large" : "medium"}
          fullWidth={!wide}
          startIcon={<CatalogIcon />}
        >
          Browse the catalog
        </Button>
      </Card>
      <Typography variant="h2" sx={sectionHeading}>
        Shop
      </Typography>
      <Box sx={grid(4, wide)}>
        {STORE_AREAS.map((area) => (
          <AreaCard key={area.key} area={area} tone="primary" row={!wide} />
        ))}
      </Box>
      <Typography variant="h2" sx={sectionHeading}>
        Store operations{" "}
        <Chip
          size="small"
          label="Administrators"
          sx={{
            height: 22,
            fontWeight: 600,
            color: "text.secondary",
            textTransform: "none",
            letterSpacing: 0,
          }}
        />
      </Typography>
      <Box sx={grid(5, wide)}>
        {OPERATIONS_AREAS.map((area) => (
          <AreaCard key={area.key} area={area} tone="secondary" row={!wide} />
        ))}
      </Box>
    </>
  );
}
