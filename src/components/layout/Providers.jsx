'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  palette: {
    primary: {
      main: '#D4AF37', // Gold
    },
    secondary: {
      main: '#FADADD', // Light Pink
    },
  },
  typography: {
    fontFamily: 'inherit',
  },
});

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <AppRouterCacheProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </AppRouterCacheProvider>
    </Provider>
  );
}
