import {
  createTheme,
  type SimplePaletteColorOptions,
} from '@mui/material/styles';

const PRIMARY_COLOR: SimplePaletteColorOptions = {
  main: '#ffffff',
  contrastText: '#000000',
};

export const theme = createTheme({
  palette: {
    primary: PRIMARY_COLOR,
    mode: 'dark',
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
          color: 'rgba(0, 0, 0, 0.87)',
          padding: 6,
          boxSizing: 'border-box',
          minWidth: 0,
        },
        outlined: {
          padding: 6,
        },
        sizeSmall: {
          minWidth: 'auto',
          minHeight: 28,
          padding: 4,
        },
        containedPrimary: {
          color: '#ffffff',
        },
      },
    },

    MuiToggleButton: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            color: 'rgba(0, 0, 0, 0.54)',
            backgroundColor: 'rgba(0, 0, 0, 0.12)',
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
        input: {
          height: '1.1876em',
          paddingTop: 14,
          paddingBottom: 14,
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

    MuiDialog: {
      styleOverrides: {
        paper: {
          overflowY: 'hidden',
        },
      },
    },

    MuiRadio: {
      styleOverrides: {
        root: {
          color: '#4d4d4d',
        },
      },
    },

    MuiAccordionSummary: {
      styleOverrides: {
        expandIconWrapper: {
          color: '#000000',
        },
      },
    },
  },
});
