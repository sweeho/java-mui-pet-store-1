import { createTheme } from "@mui/material/styles";

import tokens from "../../design/tokens.mui.json";

/**
 * The one MUI theme. Its colours, type and shape come from design/tokens.mui.json, so a design
 * system changes the look by replacing that file, not this one.
 */
export const theme = createTheme({
  palette: tokens.palette,
  typography: tokens.typography,
  shape: tokens.shape,
  components: {
    // The mockups' buttons are 36px high (44px large) with 16px / 20px of side padding.
    MuiButton: {
      styleOverrides: {
        root: { height: 36, padding: "0 16px" },
        sizeLarge: { height: 44, padding: "0 20px" },
      },
    },
  },
});
