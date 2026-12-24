import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";

const FILTERS = [96, 88, 80, 104, 84];

/** What a page shows while its data is on the way: the shape of the page as skeletons, and a status line. */
export function LoadingFrame({ label = "Loading…" }: { label?: string }) {
  return (
    <Box data-testid="loading-frame">
      <Box role="status" aria-live="polite" sx={{ position: "absolute", left: -10000 }}>
        {label}
      </Box>
      <Box aria-hidden>
        <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
          {FILTERS.map((w) => (
            <Skeleton key={w} variant="rounded" width={w} height={32} />
          ))}
        </Box>
        <Box
          sx={{
            display: "grid",
            gap: 2,
            mb: 2,
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <Box
              key={i}
              sx={{
                bgcolor: "background.paper",
                border: 1,
                borderColor: "divider",
                borderRadius: 1,
                p: 2,
              }}
            >
              <Skeleton variant="rounded" height={120} sx={{ mb: 1.5 }} />
              <Skeleton width="70%" height={14} sx={{ mb: 1 }} />
              <Skeleton width="40%" height={12} />
            </Box>
          ))}
        </Box>
        <Box
          sx={{ bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: 1 }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                p: 2,
                borderBottom: i < 4 ? 1 : 0,
                borderColor: "divider",
              }}
            >
              <Skeleton width={80} height={12} />
              <Skeleton width="30%" height={12} sx={{ flex: "none" }} />
              <Skeleton width={64} height={12} />
            </Box>
          ))}
        </Box>
      </Box>
      <Typography sx={{ color: "text.secondary", fontSize: 12, mt: 1.5 }}>{label}</Typography>
    </Box>
  );
}
