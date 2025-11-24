// Gradient definitions using VG B2C design tokens
import { vgB2cLightTokens } from './palette';

export const gradients = {
  primary: `linear-gradient(135deg, ${vgB2cLightTokens.interactive.primaryAccent} 0%, ${vgB2cLightTokens.textAndIcon.accent} 100%)`,
  secondary: `linear-gradient(135deg, ${vgB2cLightTokens.interactive.secondary} 0%, ${vgB2cLightTokens.surface.primary} 100%)`,
  surface: `linear-gradient(135deg, ${vgB2cLightTokens.surface.primary} 0%, ${vgB2cLightTokens.background.primary} 100%)`,
  accent: `linear-gradient(135deg, ${vgB2cLightTokens.textAndIcon.accent} 0%, ${vgB2cLightTokens.interactive.primaryAccent} 100%)`,
};

export type Gradients = typeof gradients;
