import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      900: '#181818',
      800: '#212121',
      700: '#2E2E2E',
      600: '#313131',
      500: '#404040',
      main: '#111111',
      light: '#313131',
      dark: '#000000',
    },
    secondary: {
      main: '#ffffff',
      text: '#B4B4B4',
      text2: '#C8C8C8',
    },
    accent: {
      main: '#c5a95e',
      select: '#C6AA5F',
      10: '#e9daba',
      transparent10: 'rgba(197,169,94,0.1)',
      hover: { 100: '#b59b57', 40: '#706a65', 4: '#28241f' },
    },
    error: { main: '#d32f2f', light: '#ef5350' },
    warning: { main: '#e6ab10' },
    success: { main: '#4aa564' },
  },
  typography: {
    fontFamily: 'Open Sans, sans-serif',
    fontSize: 14,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*::-webkit-scrollbar': { width: '6px', height: '6px' },
        '*::-webkit-scrollbar-track': { background: '#1a1a1a' },
        '*::-webkit-scrollbar-thumb': { background: '#c5a95e', borderRadius: '3px' },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          backgroundColor: '#2E2E2E',
          color: '#ffffff',
          '&:hover': { backgroundColor: '#313131' },
          '&.Mui-selected': { backgroundColor: '#3a3020' },
        },
      },
    },
  },
});

export default theme;
