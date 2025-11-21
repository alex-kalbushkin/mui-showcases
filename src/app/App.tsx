import CssBaseline from '@mui/material/CssBaseline';
import { StyledEngineProvider } from '@mui/material/styles';
import { ThemeProvider } from '@mui/material/styles';
import { StrictMode } from 'react';
import { theme } from '../common/styles/theme';
import MasterPage from '../pages/MasterPage/MasterPage';

import './index.css';

function App() {
  return (
    <StrictMode>
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <MasterPage />
        </ThemeProvider>
      </StyledEngineProvider>
    </StrictMode>
  );
}

export default App;
