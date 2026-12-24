import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export interface StateFrameProps {
  testId?: string;
  role?: "alert";
  icon: ReactNode;
  /** A theme palette key for the circle: its light shade behind its main shade. */
  tone: "primary" | "error" | "neutral";
  title: string;
  message: string;
  children?: ReactNode;
}

/** The layout every state frame shares: a circle with an icon, a heading, a line of text and actions. */
export function StateFrame({
  testId,
  role,
  icon,
  tone,
  title,
  message,
  children,
}: StateFrameProps) {
  const headingId = `${testId ?? "state"}-heading`;
  return (
    <Box
      component="section"
      data-testid={testId}
      role={role}
      aria-labelledby={headingId}
      sx={{
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderRadius: 1,
        px: 3,
        py: 7,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box
        aria-hidden
        sx={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          mb: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: tone === "neutral" ? "action.hover" : `${tone}.light`,
          color: tone === "neutral" ? "text.secondary" : `${tone}.main`,
          "& svg": { fontSize: 32 },
        }}
      >
        {icon}
      </Box>
      <Typography id={headingId} variant="h2" component="h2" sx={{ fontSize: 18, mb: 1 }}>
        {title}
      </Typography>
      <Typography sx={{ color: "text.secondary", maxWidth: 440, mb: 3 }}>{message}</Typography>
      {children && (
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            justifyContent: "center",
            flexDirection: { xs: "column", md: "row" },
            width: { xs: "100%", md: "auto" },
            // On a phone each action is a full-width, 48px target.
            "& .MuiButton-root": { height: { xs: 48, md: 36 } },
          }}
        >
          {children}
        </Box>
      )}
    </Box>
  );
}
