import {
  createTheme,
  type SimplePaletteColorOptions,
} from '@mui/material/styles';

const PRIMARY_COLOR: SimplePaletteColorOptions = {
  main: '#1976d2',
  light: '#42a5f5',
  dark: '#1565c0',
  contrastText: '#ffffff',
};

export const theme = createTheme({
  palette: {
    primary: PRIMARY_COLOR,
    mode: 'dark',
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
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
          color: '#ffffff',
          padding: 6,
          boxSizing: 'border-box',
          minWidth: 0,
        },
        outlined: {
          padding: 6,
          borderColor: '#ffffff',
          color: '#ffffff',
          '&:hover': {
            borderColor: '#ffffff',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
          },
        },
        sizeSmall: {
          minWidth: 'auto',
          minHeight: 28,
          padding: 4,
        },
        containedPrimary: {
          color: '#ffffff',
          backgroundColor: '#1976d2',
          '&:hover': {
            backgroundColor: '#1565c0',
          },
        },
      },
    },

    MuiToggleButton: {
      styleOverrides: {
        root: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-selected': {
            color: '#ffffff',
            backgroundColor: '#1976d2',
            '&:hover': {
              backgroundColor: '#1565c0',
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
          color: '#ffffff',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.23)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.5)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#1976d2',
          },
        },
        input: {
          height: '1.1876em',
          paddingTop: 14,
          paddingBottom: 14,
          color: '#ffffff',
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
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-checked': {
            color: '#1976d2',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-checked': {
            color: '#1976d2',
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-checked': {
            color: '#1976d2',
          },
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: '#1976d2',
          },
        },
        track: {
          backgroundColor: 'rgba(255, 255, 255, 0.3)',
        },
      },
    },

    MuiAccordionSummary: {
      styleOverrides: {
        expandIconWrapper: {
          color: '#ffffff',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#1e1e1e',
          color: '#ffffff',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1e1e1e',
          color: '#ffffff',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardInfo: {
          backgroundColor: '#1976d2',
          color: '#ffffff',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          overflowY: 'hidden',
          backgroundColor: '#1e1e1e',
          color: '#ffffff',
        },
      },
    },
  },
});
