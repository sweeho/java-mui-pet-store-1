import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { useQuery } from "@tanstack/react-query";
import { Link as RouterLink } from "react-router";
import { z } from "zod";

import { useSignIn } from "../auth/session";
import { AccessDeniedFrame } from "../components/frames/AccessDeniedFrame";
import { EmptyFrame } from "../components/frames/EmptyFrame";
import { QueryFrame } from "../components/frames/QueryFrame";
import { CatalogIcon } from "../components/icons";
import { ApiError, apiFetch } from "../lib/api";
import { AREAS } from "../routes";

const itemsSchema = z.array(z.unknown());

function itemLabel(item: unknown, index: number): string {
  if (typeof item === "object" && item !== null) {
    const { name, title } = item as { name?: unknown; title?: unknown };
    if (typeof name === "string") return name;
    if (typeof title === "string") return title;
  }
  return `Item ${String(index + 1)}`;
}

/** The area's data as the backend lists it; a path the backend does not serve yet is an empty list. */
async function fetchArea(path: string): Promise<unknown[]> {
  const res = await apiFetch(path);
  if (res.status === 404) return [];
  if (!res.ok) {
    throw new ApiError(`The page could not be loaded (HTTP ${String(res.status)}).`, res.status);
  }
  return itemsSchema.parse(await res.json());
}

function renderItems(items: unknown[]) {
  return (
    <List>
      {items.map((item, i) => (
        <ListItem key={i} divider>
          <ListItemText primary={itemLabel(item, i)} />
        </ListItem>
      ))}
    </List>
  );
}

/** The placeholder page of one primary area, until its capability replaces it. */
export function AreaPage({ area: key }: { area: string }) {
  const area = AREAS.find((a) => a.path === `/${key}` || a.key === key);
  const signIn = useSignIn();
  const segment = area ? area.path.slice(1) : key;
  const label = area?.label ?? key;
  // No automatic retries: the error frame's "Try again" is the retry the user sees.
  const query = useQuery({
    queryKey: ["area", segment],
    queryFn: () => fetchArea(segment),
    retry: false,
  });
  const home = (
    <Button component={RouterLink} to="/" variant="outlined">
      Back to home
    </Button>
  );
  // Only operations pages are administrators' own; a store page the server refuses is an error.
  const refused =
    area?.group === "operations" &&
    query.error instanceof ApiError &&
    (query.error.status === 401 || query.error.status === 403);
  return (
    <>
      <Breadcrumbs aria-label="Breadcrumb" sx={{ fontSize: 12, mb: 1 }}>
        <Link component={RouterLink} to="/" underline="hover">
          Home
        </Link>
        <Typography component="span" sx={{ fontSize: 12, color: "text.secondary" }}>
          {label}
        </Typography>
      </Breadcrumbs>
      <Typography variant="h1" sx={{ fontSize: 24, lineHeight: 1.25 }}>
        {label}
      </Typography>
      <Typography sx={{ color: "text.secondary", mt: 0.5, mb: 3 }}>{area?.summary}</Typography>
      {refused ? (
        <AccessDeniedFrame
          title={`You don't have access to ${label}`}
          message="This area is for store administrators. Sign in with an administrator account, or go back to the store."
          onSignIn={signIn.enabled && !signIn.isSignedIn ? signIn.signIn : undefined}
          action={home}
        />
      ) : (
        <QueryFrame
          query={query}
          loadingLabel={`Loading the ${label.toLowerCase()}…`}
          errorTitle={`We couldn't load ${label}`}
          errorAction={home}
          isEmpty={(items) => items.length === 0}
          empty={
            <EmptyFrame
              title={area?.empty?.title ?? `${label} is coming soon`}
              message={
                area?.empty?.message ??
                "Nothing is here yet. Browse the catalog or go back to the start."
              }
              action={
                <>
                  <Button
                    component={RouterLink}
                    to="/catalog"
                    variant="contained"
                    startIcon={<CatalogIcon />}
                  >
                    Browse the catalog
                  </Button>
                  {home}
                </>
              }
            />
          }
          render={renderItems}
        />
      )}
    </>
  );
}
