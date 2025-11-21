/**
 * Color constants for the application
 * These values should match the theme configuration and be used consistently across components
 */

// Primary Colors (Blue)
export const PRIMARY_MAIN = '#1976d2';
export const PRIMARY_LIGHT = '#42a5f5';
export const PRIMARY_DARK = '#1565c0';
export const PRIMARY_CONTRAST_TEXT = '#ffffff';

// Background Colors
export const BACKGROUND_DEFAULT = '#121212';
export const BACKGROUND_PAPER = '#1e1e1e';

// Text Colors
export const TEXT_PRIMARY = '#ffffff';
export const TEXT_SECONDARY = 'rgba(255, 255, 255, 0.7)';

// Border Colors
export const BORDER_DEFAULT = 'rgba(255, 255, 255, 0.23)';
export const BORDER_HOVER = 'rgba(255, 255, 255, 0.5)';
export const BORDER_DIVIDER = 'rgba(255, 255, 255, 0.12)';

// Hover/Overlay Colors
export const HOVER_OVERLAY_LIGHT = 'rgba(255, 255, 255, 0.08)';
export const HOVER_OVERLAY_MEDIUM = 'rgba(255, 255, 255, 0.12)';
export const HOVER_OVERLAY_DARK = 'rgba(255, 255, 255, 0.3)';

// Error Colors
export const ERROR_MAIN = '#d32f2f';

// Success Colors
export const SUCCESS_MAIN = '#4caf50';

// Color Object for easier access
export const COLORS = {
  primary: {
    main: PRIMARY_MAIN,
    light: PRIMARY_LIGHT,
    dark: PRIMARY_DARK,
    contrastText: PRIMARY_CONTRAST_TEXT,
  },
  background: {
    default: BACKGROUND_DEFAULT,
    paper: BACKGROUND_PAPER,
  },
  text: {
    primary: TEXT_PRIMARY,
    secondary: TEXT_SECONDARY,
  },
  border: {
    default: BORDER_DEFAULT,
    hover: BORDER_HOVER,
    divider: BORDER_DIVIDER,
  },
  hover: {
    light: HOVER_OVERLAY_LIGHT,
    medium: HOVER_OVERLAY_MEDIUM,
    dark: HOVER_OVERLAY_DARK,
  },
  error: {
    main: ERROR_MAIN,
  },
  success: {
    main: SUCCESS_MAIN,
  },
};
