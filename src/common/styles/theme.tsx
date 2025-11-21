import {
  createTheme,
  type SimplePaletteColorOptions,
} from '@mui/material/styles';
import {
  PRIMARY_MAIN,
  PRIMARY_LIGHT,
  PRIMARY_DARK,
  PRIMARY_CONTRAST_TEXT,
  BACKGROUND_DEFAULT,
  BACKGROUND_PAPER,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  BORDER_DEFAULT,
  BORDER_HOVER,
  HOVER_OVERLAY_LIGHT,
  HOVER_OVERLAY_DARK,
} from './colors.constants';

const PRIMARY_COLOR: SimplePaletteColorOptions = {
  main: PRIMARY_MAIN,
  light: PRIMARY_LIGHT,
  dark: PRIMARY_DARK,
  contrastText: PRIMARY_CONTRAST_TEXT,
};

export const theme = createTheme({
  palette: {
    primary: PRIMARY_COLOR,
    mode: 'dark',
    background: {
      default: BACKGROUND_DEFAULT,
      paper: BACKGROUND_PAPER,
    },
    text: {
      primary: TEXT_PRIMARY,
      secondary: TEXT_SECONDARY,
    },
  },

  typography: {
    body1: { fontSize: '0.875rem', lineHeight: 1.43 },
    h1: { fontSize: '3.0rem', fontWeight: 900 },
    h2: { fontSize: '2.4rem', fontWeight: 800 },
    h3: { fontSize: '1.8rem', fontWeight: 600 },
    h4: { fontSize: '1.2rem', fontWeight: 400 },
    h5: { fontSize: '1.0rem' },
    h6: { fontSize: '0.9rem' },
  },

  components: {
    MuiListItem: {
      styleOverrides: {
        root: {
          paddingLeft: 8,
          paddingRight: 8,
        },
      },
    },

    MuiListItemIcon: {
      styleOverrides: {
        root: {
          marginRight: 4,
          minWidth: 'auto',
        },
      },
    },

    MuiListItemText: {
      styleOverrides: {
        dense: {
          fontSize: 'initial',
          marginLeft: 4,
          padding: 0,
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          color: TEXT_PRIMARY,
          padding: 6,
          boxSizing: 'border-box',
          minWidth: 0,
        },
        outlined: {
          padding: 6,
          borderColor: TEXT_PRIMARY,
          color: TEXT_PRIMARY,
          '&:hover': {
            borderColor: TEXT_PRIMARY,
            backgroundColor: HOVER_OVERLAY_LIGHT,
          },
        },
        sizeSmall: {
          minWidth: 'auto',
          minHeight: 28,
          padding: 4,
        },
        containedPrimary: {
          color: TEXT_PRIMARY,
          backgroundColor: PRIMARY_MAIN,
          '&:hover': {
            backgroundColor: PRIMARY_DARK,
          },
        },
      },
    },

    MuiToggleButton: {
      styleOverrides: {
        root: {
          color: TEXT_SECONDARY,
          '&.Mui-selected': {
            color: TEXT_PRIMARY,
            backgroundColor: PRIMARY_MAIN,
            '&:hover': {
              backgroundColor: PRIMARY_DARK,
            },
          },
        },
      },
    },

    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          marginTop: -6,
          marginBottom: -6,
          '&:last-child': {
            paddingBottom: 0,
          },
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          color: TEXT_PRIMARY,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: BORDER_DEFAULT,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: BORDER_HOVER,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: PRIMARY_MAIN,
          },
        },
        input: {
          height: '1.1876em',
          paddingTop: 14,
          paddingBottom: 14,
          color: TEXT_PRIMARY,
        },
        multiline: {
          paddingTop: 14,
          paddingBottom: 14,
        },
        notchedOutline: {
          zIndex: 1,
        },
        inputMultiline: {
          padding: 0,
        },
      },
    },

    MuiFormControl: {
      styleOverrides: {
        marginDense: {
          marginTop: 10,
          marginBottom: 9,
        },
      },
    },

    MuiSelect: {
      styleOverrides: {
        select: {
          paddingRight: 32,
          fontSize: 16,
          minHeight: '1.1rem',
        },
        icon: {
          right: 7,
        },
      },
    },

    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 0,
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 0,
          '&.Mui-selected': {
            fontWeight: 600,
          },
        },
      },
    },

    MuiRadio: {
      styleOverrides: {
        root: {
          color: TEXT_SECONDARY,
          '&.Mui-checked': {
            color: PRIMARY_MAIN,
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: TEXT_SECONDARY,
          '&.Mui-checked': {
            color: PRIMARY_MAIN,
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          color: TEXT_SECONDARY,
          '&.Mui-checked': {
            color: PRIMARY_MAIN,
          },
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: PRIMARY_MAIN,
          },
        },
        track: {
          backgroundColor: HOVER_OVERLAY_DARK,
        },
      },
    },

    MuiAccordionSummary: {
      styleOverrides: {
        expandIconWrapper: {
          color: TEXT_PRIMARY,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: BACKGROUND_PAPER,
          color: TEXT_PRIMARY,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: BACKGROUND_PAPER,
          color: TEXT_PRIMARY,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardInfo: {
          backgroundColor: PRIMARY_MAIN,
          color: TEXT_PRIMARY,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          overflowY: 'hidden',
          backgroundColor: BACKGROUND_PAPER,
          color: TEXT_PRIMARY,
        },
      },
    },
  },
});
