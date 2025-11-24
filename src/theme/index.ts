import { getTheme } from './getTheme';
import { palette } from './paletteConfig';
import { baseTypography } from './typography';
import { gradients } from '../theme/gradients';

// Typography configuration
const typography = {
  ...baseTypography,
};

// Create the main theme
export const vgTheme = getTheme({ 
  palette, 
  typography, 
  gradients 
});

// Export individual components for flexibility
export { palette, typography, gradients, getTheme };
export { vgB2cLightTokens, vgB2cGlobalsTokens } from './palette';

