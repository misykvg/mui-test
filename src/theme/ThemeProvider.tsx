import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { vgB2cLightTokens, vgB2cDarkTokens, vgB2cGlobalsTokens } from './palette';
import { gradients } from './gradients';
import { baseTypography } from './typography';
import { palette } from './paletteConfig';

// Theme mode context
interface ThemeModeContextType {
  mode: 'light' | 'dark';
  toggleMode: () => void;
  setMode: (mode: 'light' | 'dark') => void;
  tokens: any; // Add tokens to context
}

const ThemeModeContext = createContext<ThemeModeContextType | undefined>(undefined);

// Custom hook to use theme mode
export const useThemeMode = () => {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return context;
};

// Theme provider component
export const ThemeModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<'light' | 'dark'>(() => {
    // Check localStorage first, then system preference
    const savedMode = localStorage.getItem('theme-mode');
    if (savedMode === 'light' || savedMode === 'dark') {
      return savedMode;
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const toggleMode = () => {
    setModeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setMode = (newMode: 'light' | 'dark') => {
    setModeState(newMode);
  };

  // Save to localStorage whenever mode changes
  useEffect(() => {
    localStorage.setItem('theme-mode', mode);
  }, [mode]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      // Only update if user hasn't manually set a preference
      const savedMode = localStorage.getItem('theme-mode');
      if (!savedMode) {
        setModeState(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Get current theme tokens based on mode
  const currentTokens = mode === 'light' ? vgB2cLightTokens : vgB2cDarkTokens;

  // Create theme with current mode
  const theme = createTheme({
    palette: palette,
    typography: baseTypography,
    
    // Custom gradients property
    gradients,
    
    // VG B2C design tokens - available as theme.vgB2cLight, theme.vgB2cDark, and theme.vgB2cGlobals
    vgB2cLight: vgB2cLightTokens,
    vgB2cDark: vgB2cDarkTokens,
    vgB2cGlobals: vgB2cGlobalsTokens,
  });

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode, setMode, tokens: currentTokens }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
};
