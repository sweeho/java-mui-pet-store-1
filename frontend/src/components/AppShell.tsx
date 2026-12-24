import AppBar from "@mui/material/AppBar";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useTheme } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState, type MouseEvent } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

import { useSignIn } from "../auth/session";
import { OPERATIONS_AREAS, PRODUCT_NAME, STORE_AREAS, type Area } from "../routes";
import {
  CartIcon,
  CloseIcon,
  ExpandIcon,
  GlobeIcon,
  HomeIcon,
  MenuIcon,
  PawMark,
  PersonIcon,
} from "./icons";
import { useCartCount } from "./useCartCount";

const RAIL_WIDTH = 240;
const headerIconButton = { width: 48, height: 48, color: "text.primary" } as const;
const YEAR = new Date().getFullYear();

const LANGUAGES = [
  { tag: "en", name: "English", locale: "en_US" },
  { tag: "ja", name: "日本語", locale: "ja_JP" },
  { tag: "zh", name: "中文", locale: "zh_CN" },
] as const;

/** Plain-text labels for a count in the cart: "Cart" until the cart reports one. */
function cartLabel(count: number | undefined): string {
  if (count === undefined) return "Cart";
  return `Cart, ${String(count)} ${count === 1 ? "item" : "items"}`;
}

function Brand() {
  return (
    <Box
      component={Link}
      to="/"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        fontWeight: 700,
        fontSize: 16,
        width: { md: 224 },
        color: "text.primary",
        textDecoration: "none",
      }}
    >
      <Box component="span" sx={{ color: "primary.main", display: "flex" }}>
        <PawMark />
      </Box>
      {PRODUCT_NAME}
    </Box>
  );
}

function LanguageMenu({
  language,
  onChange,
}: {
  language: (typeof LANGUAGES)[number];
  onChange: (tag: string) => void;
}) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  return (
    <>
      <Button
        color="inherit"
        aria-haspopup="menu"
        aria-expanded={anchor ? "true" : undefined}
        aria-label={`Language: ${language.name}`}
        startIcon={<GlobeIcon fontSize="small" />}
        endIcon={<ExpandIcon fontSize="small" />}
        onClick={(e: MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)}
      >
        {language.name}
      </Button>
      <Menu anchorEl={anchor} open={anchor !== null} onClose={() => setAnchor(null)}>
        <ListSubheader sx={{ lineHeight: 2.5, fontSize: 12 }}>Language</ListSubheader>
        {LANGUAGES.map((l) => (
          <MenuItem
            key={l.tag}
            lang={l.tag}
            selected={l.tag === language.tag}
            onClick={() => {
              onChange(l.tag);
              setAnchor(null);
            }}
            sx={{ minWidth: 200, gap: 2, justifyContent: "space-between" }}
          >
            {l.name}
            <Typography component="span" variant="caption" sx={{ color: "text.secondary" }}>
              {l.locale}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

function AccountControl() {
  const signIn = useSignIn();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  if (!signIn.enabled || signIn.isLoading) return null;
  if (!signIn.isSignedIn) {
    return (
      <Button variant="contained" onClick={signIn.signIn}>
        Sign in
      </Button>
    );
  }
  return (
    <>
      <Button
        color="inherit"
        aria-haspopup="menu"
        aria-expanded={anchor ? "true" : undefined}
        aria-label="Account menu"
        startIcon={<PersonIcon fontSize="small" />}
        endIcon={<ExpandIcon fontSize="small" />}
        onClick={(e: MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)}
      >
        Account
      </Button>
      <Menu anchorEl={anchor} open={anchor !== null} onClose={() => setAnchor(null)}>
        <MenuItem component={Link} to="/account" onClick={() => setAnchor(null)}>
          Account
        </MenuItem>
        <MenuItem
          onClick={() => {
            setAnchor(null);
            signIn.signOut();
          }}
        >
          Sign out
        </MenuItem>
      </Menu>
    </>
  );
}

function RailItem({
  to,
  label,
  Icon,
  end,
  onNavigate,
}: {
  to: string;
  label: string;
  Icon: Area["Icon"];
  end?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Box component="li" sx={{ listStyle: "none" }}>
      <ListItemButton
        component={NavLink}
        to={to}
        end={end}
        onClick={onNavigate}
        sx={{
          borderRadius: 1,
          height: 40,
          fontWeight: 500,
          "& .MuiListItemIcon-root": { minWidth: 32, color: "text.secondary" },
          "&.active": {
            bgcolor: "primary.main",
            color: "primary.contrastText",
            "& .MuiListItemIcon-root": { color: "primary.contrastText" },
            "&:hover": { bgcolor: "primary.dark" },
          },
        }}
      >
        <ListItemIcon>
          <Icon />
        </ListItemIcon>
        <ListItemText primary={label} slotProps={{ primary: { sx: { fontWeight: "inherit" } } }} />
      </ListItemButton>
    </Box>
  );
}

const groupHeading = {
  px: 1.5,
  pt: 1.5,
  pb: 0.75,
  lineHeight: "inherit",
  fontSize: 12,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "text.secondary",
} as const;

/** The left rail: the landing page and every primary area, grouped by job. */
function Rail({ onNavigate }: { onNavigate?: () => void }) {
  const signIn = useSignIn();
  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{ display: "flex", flexDirection: "column", height: "100%", p: "16px 12px 12px" }}
    >
      <List disablePadding>
        <ListSubheader component="li" disableSticky sx={{ ...groupHeading, pt: 0 }}>
          Store
        </ListSubheader>
        <RailItem to="/" end label="Home" Icon={HomeIcon} onNavigate={onNavigate} />
        {STORE_AREAS.map((a) => (
          <RailItem key={a.key} to={a.path} label={a.label} Icon={a.Icon} onNavigate={onNavigate} />
        ))}
        <ListSubheader component="li" disableSticky sx={groupHeading}>
          Operations
        </ListSubheader>
        {OPERATIONS_AREAS.map((a) => (
          <RailItem key={a.key} to={a.path} label={a.label} Icon={a.Icon} onNavigate={onNavigate} />
        ))}
      </List>
      {signIn.enabled && (
        <Box
          sx={{
            mt: "auto",
            borderTop: 1,
            borderColor: "divider",
            pt: 1.5,
            px: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            fontSize: 12,
            color: "text.secondary",
          }}
        >
          <PersonIcon fontSize="small" />
          <Box>
            <Box component="b" sx={{ display: "block", color: "text.primary", fontSize: 13 }}>
              {signIn.isSignedIn ? "Signed in" : "Not signed in"}
            </Box>
            {signIn.isSignedIn ? "You can check out" : "Sign in to check out"}
          </Box>
        </Box>
      )}
    </Box>
  );
}

/** The page every route sits in: header, left rail, the page, footer. */
export function AppShell() {
  const theme = useTheme();
  const wide = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [languageTag, setLanguageTag] = useState<string>("en");
  const language = LANGUAGES.find((l) => l.tag === languageTag) ?? LANGUAGES[0];
  const cartCount = useCartCount();
  const { pathname } = useLocation();
  // A navigation closes the drawer without an effect: it is open only for the page it was opened on.
  const [openedOn, setOpenedOn] = useState(pathname);
  const open = drawerOpen && openedOn === pathname;

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <AppBar
        position="static"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Toolbar sx={{ gap: 1, px: { xs: 1, md: 2 }, minHeight: { xs: 56, md: 56 } }}>
          {!wide && (
            <IconButton
              aria-label="Open navigation"
              sx={headerIconButton}
              onClick={() => {
                setOpenedOn(pathname);
                setDrawerOpen(true);
              }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Brand />
          <Box sx={{ flex: 1 }} />
          {wide && <LanguageMenu language={language} onChange={setLanguageTag} />}
          {wide ? (
            <Button
              component={Link}
              to="/cart"
              variant="outlined"
              aria-label={cartLabel(cartCount)}
              startIcon={<CartIcon fontSize="small" />}
            >
              Cart{cartCount === undefined ? "" : ` (${String(cartCount)})`}
            </Button>
          ) : (
            <IconButton
              component={Link}
              to="/cart"
              aria-label={cartLabel(cartCount)}
              sx={headerIconButton}
            >
              <Badge badgeContent={cartCount} color="primary">
                <CartIcon />
              </Badge>
            </IconButton>
          )}
          <AccountControl />
        </Toolbar>
      </AppBar>
      <Box sx={{ display: "flex", flex: 1 }}>
        {wide ? (
          <Box
            sx={{
              width: RAIL_WIDTH,
              flex: "none",
              bgcolor: "background.paper",
              borderRight: 1,
              borderColor: "divider",
            }}
          >
            <Rail />
          </Box>
        ) : (
          <Drawer
            open={open}
            onClose={() => setDrawerOpen(false)}
            slotProps={{ paper: { sx: { width: 300 } } }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 1,
                pl: 2,
              }}
            >
              <LanguageMenu language={language} onChange={setLanguageTag} />
              <IconButton aria-label="Close navigation" onClick={() => setDrawerOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Rail onNavigate={() => setDrawerOpen(false)} />
          </Drawer>
        )}
        <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <Box component="main" sx={{ flex: 1, p: { xs: 2, md: 3 } }}>
            <Outlet />
          </Box>
          <Box
            component="footer"
            sx={{
              borderTop: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              px: { xs: 2, md: 3 },
              py: 2,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "stretch", md: "center" },
              gap: { xs: 1.25, md: 3 },
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            <span>
              <Box component="b" sx={{ color: "text.primary" }}>
                {PRODUCT_NAME}
              </Box>{" "}
              · © {YEAR}
            </span>
            <Box
              component="nav"
              aria-label="Footer"
              sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}
            >
              {["/catalog", "/cart", "/account", "/orders", "/suppliers"].map((path) => {
                const area = [...STORE_AREAS, ...OPERATIONS_AREAS].find((a) => a.path === path);
                return area ? (
                  <Box
                    key={path}
                    component={Link}
                    to={path}
                    sx={{
                      color: "primary.main",
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: { xs: 32, md: "auto" },
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    {area.label}
                  </Box>
                ) : null;
              })}
            </Box>
            <Box sx={{ flex: 1 }} />
            <span>English · 日本語 · 中文</span>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
