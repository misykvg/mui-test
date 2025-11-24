import React from 'react';
import { IconButton, Tooltip, Box } from '@mui/material';
import { LightMode, DarkMode } from '@mui/icons-material';
import { useThemeMode } from './ThemeProvider';

export const ThemeToggle: React.FC = () => {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
      <IconButton
        onClick={toggleMode}
        color="inherit"
        sx={{
          borderRadius: 1,
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'action.hover',
          },
        }}
      >
        {mode === 'light' ? <DarkMode /> : <LightMode />}
      </IconButton>
    </Tooltip>
  );
};

// Alternative: Toggle with text
export const ThemeToggleWithText: React.FC = () => {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Box
      onClick={toggleMode}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        cursor: 'pointer',
        padding: 1,
        borderRadius: 1,
        transition: 'background-color 0.3s ease',
        '&:hover': {
          backgroundColor: 'action.hover',
        },
      }}
    >
      {mode === 'light' ? <DarkMode /> : <LightMode />}
      <span>{mode === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
    </Box>
  );
};

// Alternative: Switch component
export const ThemeSwitch: React.FC = () => {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        padding: 1,
        borderRadius: 1,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <LightMode fontSize="small" />
      <Box
        onClick={toggleMode}
        sx={{
          width: 40,
          height: 20,
          borderRadius: 10,
          backgroundColor: mode === 'dark' ? 'primary.main' : 'action.disabled',
          position: 'relative',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 2,
            left: mode === 'dark' ? 22 : 2,
            width: 16,
            height: 16,
            borderRadius: '50%',
            backgroundColor: 'white',
            transition: 'left 0.3s ease',
          },
        }}
      />
      <DarkMode fontSize="small" />
    </Box>
  );
};
