import Box from "@mui/material/Box";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import LinearProgress from "@mui/material/LinearProgress";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useQuery } from "@tanstack/react-query";
import { Link as RouterLink, useSearchParams } from "react-router";
import { z } from "zod";

import { useSignIn } from "../auth/session";
import { AccessDeniedFrame } from "../components/frames/AccessDeniedFrame";
import { ErrorFrame } from "../components/frames/ErrorFrame";
import { ApiError, apiFetch } from "../lib/api";

const populateSchema = z.object({
  loaded: z.boolean(),
  categories: z.number(),
  products: z.number(),
  items: z.number(),
});

/** Asks the backend to load the reference data; an administrator's action. */
async function populate(forcefully: boolean) {
  const res = await apiFetch(`populate?forcefully=${String(forcefully)}`, { method: "POST" });
  if (!res.ok) {
    throw new ApiError(
      `The store data could not be loaded (HTTP ${String(res.status)}).`,
      res.status,
    );
  }
  return populateSchema.parse(await res.json());
}

interface Step {
  title: string;
  detail: string;
  locales?: boolean;
}

const STEPS: readonly Step[] = [
  {
    title: "Tables, keys and checks",
    detail: "Categories, products, items, inventory, orders, accounts and counters",
  },
  { title: "Categories", detail: "Birds, Fish, Dogs, Reptiles, Cats", locales: true },
  { title: "Products", detail: "Names and descriptions for each category", locales: true },
  {
    title: "Items and inventory",
    detail: "List prices, unit costs, attributes and stock quantities",
    locales: true,
  },
  {
    title: "Users and customer accounts",
    detail: "Sign-on users, contact details, language and favourite category",
  },
];

const LOCALES = ["en_US", "ja_JP", "zh_CN"] as const;

function StepRow({ step, done }: { step: Step; done: boolean }) {
  return (
    <Box
      component="li"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        minHeight: 40,
        py: 1,
        borderTop: 1,
        borderColor: "divider",
        "&:first-of-type": { borderTop: 0 },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          flex: "none",
          bgcolor: done ? "success.light" : "primary.light",
          color: done ? "success.main" : "primary.main",
        }}
      >
        {done ? "✓" : <CircularProgress size={16} color="inherit" />}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography component="span" sx={{ fontWeight: 600, display: "block" }}>
          {step.title}
          {step.locales === true && (
            <Box component="span" sx={{ display: "inline-flex", gap: 0.5, ml: 0.75 }}>
              {LOCALES.map((l) => (
                <Chip
                  key={l}
                  label={l}
                  size="small"
                  variant="outlined"
                  sx={{ height: 20, fontSize: 11 }}
                />
              ))}
            </Box>
          )}
        </Typography>
        <Typography component="span" sx={{ color: "text.secondary", fontSize: 12 }}>
          {step.detail}
        </Typography>
      </Box>
      <Chip
        label={done ? "Done" : "Loading"}
        size="small"
        color={done ? "success" : "primary"}
        variant="outlined"
      />
    </Box>
  );
}

/** Loads the store's reference data, then leads on to the landing page. */
export function PopulatingPage() {
  const [params] = useSearchParams();
  const forcefully = params.get("forcefully") === "true";
  const signIn = useSignIn();
  const query = useQuery({
    queryKey: ["populate", forcefully],
    queryFn: () => populate(forcefully),
    retry: false,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
  const done = query.isSuccess;
  const refused =
    query.error instanceof ApiError && (query.error.status === 401 || query.error.status === 403);
  const total = STEPS.length;
  const finished = done ? total : 0;

  return (
    <>
      <Breadcrumbs aria-label="Breadcrumb" sx={{ fontSize: 12, mb: 1 }}>
        <Link component={RouterLink} to="/" underline="hover">
          Home
        </Link>
        <Link component={RouterLink} to="/data-model" underline="hover">
          Reference data
        </Link>
        <Typography
          component="span"
          aria-current="page"
          sx={{ fontSize: 12, color: "text.secondary" }}
        >
          Populating
        </Typography>
      </Breadcrumbs>
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 2,
          mb: 3,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography variant="h1" sx={{ fontSize: 24, lineHeight: 1.25 }}>
            {done ? "Store data loaded" : "Loading the store data"}
          </Typography>
          <Typography sx={{ color: "text.secondary", mt: 0.5 }}>
            The store&apos;s database is empty, so the catalog, inventory and starter accounts are
            being loaded. This happens once.
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          aria-disabled={done ? undefined : true}
          sx={done ? undefined : { opacity: 0.5, pointerEvents: "none" }}
        >
          Go to the landing page
        </Button>
      </Box>
      {refused ? (
        <AccessDeniedFrame
          title="Only administrators can load the store data"
          message="Sign in with an administrator account to populate the store."
          onSignIn={signIn.enabled && !signIn.isSignedIn ? signIn.signIn : undefined}
        />
      ) : query.isError ? (
        <ErrorFrame
          title="The store data could not be loaded"
          message="Something went wrong on our side. Try again in a moment."
          onRetry={() => void query.refetch()}
        />
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) 320px" },
            gap: 3,
            alignItems: "start",
          }}
        >
          <Paper
            variant="outlined"
            component="section"
            aria-labelledby="populate-progress"
            sx={{ p: 2 }}
          >
            <Box
              sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}
            >
              <Typography
                id="populate-progress"
                variant="h2"
                sx={{ fontSize: 16, fontWeight: 600 }}
              >
                Progress
              </Typography>
              <Typography sx={{ fontFamily: "monospace", fontSize: 13, color: "text.secondary" }}>
                {`${String(finished)} of ${String(total)} steps`}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={(finished / total) * 100}
              aria-label="Loading store data"
              sx={{ height: 8, borderRadius: 1 }}
            />
            <Typography
              aria-live="polite"
              sx={{ mt: 1.5, mb: 1, fontSize: 13, color: done ? "text.secondary" : "error.main" }}
            >
              {done
                ? "The store data is ready."
                : "Please wait while the Java Pet Store Supplier Application is being populated..."}
            </Typography>
            <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0 }}>
              {STEPS.map((step) => (
                <StepRow key={step.title} step={step} done={done} />
              ))}
            </Box>
          </Paper>
          <Paper variant="outlined" component="aside" sx={{ p: 2 }}>
            <Typography
              variant="h3"
              sx={{ fontSize: 12, fontWeight: 600, color: "text.secondary", mb: 1 }}
            >
              What gets loaded
            </Typography>
            <Box
              component="dl"
              sx={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "8px 12px",
                fontSize: 13,
                m: 0,
              }}
            >
              <Box component="dt" sx={{ color: "text.secondary" }}>
                Database
              </Box>
              <Box component="dd" sx={{ m: 0, fontFamily: "monospace" }}>
                PetStoreDB
              </Box>
              <Box component="dt" sx={{ color: "text.secondary" }}>
                Locales
              </Box>
              <Box component="dd" sx={{ m: 0 }}>
                English (en_US), Japanese (ja_JP), Chinese (zh_CN)
              </Box>
              <Box component="dt" sx={{ color: "text.secondary" }}>
                Source
              </Box>
              <Box component="dd" sx={{ m: 0 }}>
                The one seed-data definition shipped with the store
              </Box>
              <Box component="dt" sx={{ color: "text.secondary" }}>
                When
              </Box>
              <Box component="dd" sx={{ m: 0 }}>
                Only while the store has no data. Existing data is never overwritten.
              </Box>
            </Box>
            <Typography sx={{ mt: 2, pt: 1.5, borderTop: 1, borderColor: "divider", fontSize: 12 }}>
              Java™ Pet Store Demo 1.3.2
              <br />
              <Link href="http://java.sun.com/j2ee/blueprints/">
                Java BluePrints for the Enterprise
              </Link>
            </Typography>
          </Paper>
        </Box>
      )}
    </>
  );
}
