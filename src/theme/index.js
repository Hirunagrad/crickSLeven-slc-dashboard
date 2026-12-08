import { createTheme } from '@mui/material';

// Futuristic night-match theme: midnight navy, floodlight gold, ion blue.
// Matches Hiruna's portfolio (hiruna.netlify.app).
const navy = '#0A0E27';
const panel = '#121838';
const rim = '#232B5C';
const gold = '#FFB84D';
const ion = '#7CC8FF';
const star = '#E8ECFF';
const haze = '#8E97C2';

const display = '"Unbounded Variable", "Manrope Variable", system-ui, sans-serif';
const body = '"Manrope Variable", system-ui, -apple-system, "Segoe UI", sans-serif';

export const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 1000,
      lg: 1200,
      xl: 1920
    }
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 999
        },
        containedPrimary: {
          boxShadow: '0 0 0 1px rgba(255,213,138,0.45), 0 8px 26px -8px rgba(255,184,77,0.6)',
          '&:hover': {
            backgroundColor: '#FFD58A',
            boxShadow: '0 0 0 1px rgba(255,213,138,0.8), 0 10px 34px -6px rgba(255,184,77,0.75)'
          }
        },
        outlined: {
          borderColor: rim,
          color: star,
          '&:hover': { borderColor: ion, color: ion, backgroundColor: 'rgba(124,200,255,0.06)' }
        },
        sizeSmall: {
          padding: '6px 16px'
        },
        sizeMedium: {
          padding: '8px 20px'
        },
        sizeLarge: {
          padding: '11px 24px'
        },
        textSizeSmall: {
          padding: '7px 12px'
        },
        textSizeMedium: {
          padding: '9px 16px'
        },
        textSizeLarge: {
          padding: '12px 16px'
        }
      }
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(18, 24, 56, 0.72)',
          backdropFilter: 'blur(12px)',
          border: `1px solid ${rim}`,
          borderRadius: 18,
          boxShadow: 'inset 0 1px 0 rgba(232,236,255,0.05)'
        }
      }
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '32px 24px',
          '&:last-child': {
            paddingBottom: '32px'
          }
        }
      }
    },
    MuiCardHeader: {
      defaultProps: {
        titleTypographyProps: {
          variant: 'h6'
        },
        subheaderTypographyProps: {
          variant: 'body2'
        }
      },
      styleOverrides: {
        root: {
          padding: '32px 24px'
        }
      }
    },
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
          margin: 0,
          padding: 0
        },
        html: {
          MozOsxFontSmoothing: 'grayscale',
          WebkitFontSmoothing: 'antialiased',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%'
        },
        body: {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%',
          backgroundColor: navy,
          // floodlight glow and a faint pitch grid
          backgroundImage: [
            'radial-gradient(ellipse 60% 40% at 85% -10%, rgba(255,184,77,0.10), transparent 70%)',
            'radial-gradient(ellipse 50% 40% at 0% 110%, rgba(124,200,255,0.08), transparent 70%)',
            'linear-gradient(rgba(124,200,255,0.035) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(124,200,255,0.035) 1px, transparent 1px)'
          ].join(', '),
          backgroundSize: '100% 100%, 100% 100%, 48px 48px, 48px 48px',
          backgroundAttachment: 'fixed'
        },
        '#__next': {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          height: '100%',
          width: '100%'
        },
        '::selection': {
          backgroundColor: 'rgba(255,184,77,0.35)',
          color: '#fff'
        },
        ':focus-visible': {
          outline: `2px solid ${ion}`,
          outlineOffset: 2
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: 'rgba(10,14,39,0.6)',
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: haze },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: ion }
        },
        notchedOutline: {
          borderColor: rim
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: haze,
          '&.Mui-focused': { color: ion }
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${rim}`
        }
      }
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(124,200,255,0.06)',
          '.MuiTableCell-root': {
            color: haze
          },
          borderBottom: 'none',
          '& .MuiTableCell-root': {
            borderBottom: 'none',
            fontSize: '12px',
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: 0.5
          },
          '& .MuiTableCell-paddingCheckbox': {
            paddingTop: 4,
            paddingBottom: 4
          }
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: 'rgba(10,14,39,0.92)',
          backdropFilter: 'blur(14px)',
          borderRight: `1px solid ${rim}`
        }
      }
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          borderColor: rim,
          color: star,
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: 'rgba(124,200,255,0.06)',
            borderColor: rim,
            color: haze
          },
          '& .MuiDataGrid-cell': { borderColor: rim },
          '& .MuiDataGrid-footerContainer': { borderColor: rim }
        }
      }
    }
  },
  palette: {
    mode: 'dark',
    neutral: {
      100: '#E8ECFF',
      200: '#C9D0EE',
      300: '#AAB3DB',
      400: '#8E97C2',
      500: '#6A73A3',
      600: '#3A4378',
      700: '#232B5C',
      800: '#161D45',
      900: '#0A0E27'
    },
    action: {
      active: haze,
      focus: 'rgba(124,200,255,0.16)',
      hover: 'rgba(124,200,255,0.06)',
      selected: 'rgba(255,184,77,0.10)',
      disabledBackground: 'rgba(142,151,194,0.16)',
      disabled: 'rgba(142,151,194,0.4)'
    },
    background: {
      default: navy,
      paper: panel
    },
    divider: rim,
    primary: {
      main: gold,
      light: '#FFD58A',
      dark: '#E09A2E',
      contrastText: navy
    },
    secondary: {
      main: ion,
      light: '#A9DBFF',
      dark: '#4FA6E0',
      contrastText: navy
    },
    success: {
      main: '#3DDC97',
      light: '#6FE6B2',
      dark: '#22A36B',
      contrastText: navy
    },
    info: {
      main: ion,
      light: '#A9DBFF',
      dark: '#4FA6E0',
      contrastText: navy
    },
    warning: {
      main: '#FFB84D',
      light: '#FFD58A',
      dark: '#E09A2E',
      contrastText: navy
    },
    error: {
      main: '#FF6B6B',
      light: '#FF9393',
      dark: '#D64545',
      contrastText: navy
    },
    text: {
      primary: star,
      secondary: haze,
      disabled: 'rgba(142,151,194,0.5)'
    }
  },
  shape: {
    borderRadius: 12
  },
  shadows: [
    'none',
    ...Array.from({ length: 24 }, (_, i) =>
      `0 ${Math.round(2 + i * 1.5)}px ${Math.round(6 + i * 3)}px -6px rgba(0, 0, 0, ${0.35 + i * 0.01})`
    )
  ],
  typography: {
    button: {
      fontWeight: 600,
      fontFamily: body
    },
    fontFamily: body,
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.6
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.6
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.75
    },
    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.57
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 600,
      letterSpacing: '0.5px',
      lineHeight: 2.5
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 400,
      lineHeight: 1.66
    },
    h1: {
      fontFamily: display,
      fontWeight: 600,
      fontSize: '3.5rem',
      lineHeight: 1.1
    },
    h2: {
      fontFamily: display,
      fontWeight: 600,
      fontSize: '3rem',
      lineHeight: 1.1
    },
    h3: {
      fontFamily: display,
      fontWeight: 600,
      fontSize: '2.25rem',
      lineHeight: 1.15
    },
    h4: {
      fontFamily: display,
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.2
    },
    h5: {
      fontFamily: display,
      fontWeight: 500,
      fontSize: '1.5rem',
      lineHeight: 1.25
    },
    h6: {
      fontFamily: display,
      fontWeight: 500,
      fontSize: '1.125rem',
      lineHeight: 1.3
    }
  }
});
