import { createTheme, ThemeOptions } from '@mui/material/styles';
import { vgB2cLightTokens, vgB2cDarkTokens, vgB2cGlobalsTokens } from './palette';

// Extend MUI's ThemeOptions to include gradients and design tokens
declare module '@mui/material/styles' {
  interface ThemeOptions {
    gradients?: any;
    vgB2cLight?: any;
    vgB2cDark?: any;
    vgB2cGlobals?: any;
  }
  
  interface Theme {
    gradients: any;
    vgB2cLight: any;
    vgB2cDark: any;
    vgB2cGlobals: any;
  }
}

export const getTheme = ({
  palette,
  typography,
  gradients,
  ...otherOptions
}: ThemeOptions) => {
  return createTheme({
    palette,
    typography,

    // Custom gradients property
    gradients,
    
    // VG B2C design tokens - available as theme.vgB2cLight and theme.vgB2cDark and theme.vgB2cGlobals
    vgB2cLight: vgB2cLightTokens,
    vgB2cDark: vgB2cDarkTokens,
    vgB2cGlobals: vgB2cGlobalsTokens,

    ...otherOptions,
  });
};

