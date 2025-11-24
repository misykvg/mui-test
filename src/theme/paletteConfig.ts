import { PaletteOptions } from '@mui/material/styles';
import { vgB2cLightTokens, vgB2cGlobalsTokens, VgB2cLightTokens, VgB2cGlobalsTokens } from './palette';

// Extend MUI's PaletteOptions
declare module '@mui/material/styles' {
  interface PaletteOptions {
    vgB2cLight?: VgB2cLightTokens;
    vgB2cGlobals?: VgB2cGlobalsTokens;
  }
  
  interface Palette {
    vgB2cLight: VgB2cLightTokens;
    vgB2cGlobals: VgB2cGlobalsTokens;
  }
}

export const palette: PaletteOptions = {
  // MUI default colors
  primary: {
    main: '#1976d2',
    dark: '#1565c0',
    light: '#42a5f5',
    contrastText: '#ffffff',
  },
  
  secondary: {
    main: '#dc004e',
    dark: '#c51162',
    light: '#ff5983',
    contrastText: '#ffffff',
  },
  
  error: {
    main: '#f44336',
    dark: '#d32f2f',
    light: '#ef5350',
    contrastText: '#ffffff',
  },
  
  warning: {
    main: '#ed6c02',
    dark: '#e65100',
    light: '#ff9800',
    contrastText: '#ffffff',
  },
  
  info: {
    main: '#0288d1',
    dark: '#01579b',
    light: '#03a9f4',
    contrastText: '#ffffff',
  },
  
  success: {
    main: '#2e7d32',
    dark: '#1b5e20',
    light: '#4caf50',
    contrastText: '#ffffff',
  },
  
  background: {
    default: '#fafafa',
    paper: '#ffffff',
  },
  
  text: {
    primary: 'rgba(0, 0, 0, 0.87)',
    secondary: 'rgba(0, 0, 0, 0.6)',
    disabled: 'rgba(0, 0, 0, 0.38)',
  },
  
  divider: 'rgba(0, 0, 0, 0.12)',
  
  action: {
    active: 'rgba(0, 0, 0, 0.54)',
    hover: 'rgba(0, 0, 0, 0.04)',
    selected: 'rgba(0, 0, 0, 0.08)',
    disabled: 'rgba(0, 0, 0, 0.26)',
    disabledBackground: 'rgba(0, 0, 0, 0.12)',
  },
  
  // VG B2C tokens - using the original grouped structure!
  vgB2cLight: vgB2cLightTokens,
  vgB2cGlobals: vgB2cGlobalsTokens,
};
