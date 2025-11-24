import { useTheme } from '@mui/material/styles';
import { useThemeMode } from './ThemeProvider';

/**
 * Simple hook that returns the current mode design system tokens
 * No value recreation - just direct access to the appropriate token set
 */
export const useCurrentDsTokens = () => {
  const theme = useTheme();
  const { mode } = useThemeMode();
  
  return mode === 'light' ? theme.vgB2cLight : theme.vgB2cDark;
};
