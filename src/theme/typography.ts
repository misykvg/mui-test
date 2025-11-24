import { TypographyVariantsOptions } from '@mui/material/styles';
import { vgB2cLightTokens } from './palette';

export const baseTypography: TypographyVariantsOptions = {
  fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontWeight: 600,
    color: vgB2cLightTokens.textAndIcon.primary,
    fontSize: '2.5rem',
    lineHeight: 1.2,
  },
  h2: {
    fontWeight: 600,
    color: vgB2cLightTokens.textAndIcon.primary,
    fontSize: '2rem',
    lineHeight: 1.3,
  },
  h3: {
    fontWeight: 600,
    color: vgB2cLightTokens.textAndIcon.primary,
    fontSize: '1.75rem',
    lineHeight: 1.3,
  },
  h4: {
    fontWeight: 600,
    color: vgB2cLightTokens.textAndIcon.primary,
    fontSize: '1.5rem',
    lineHeight: 1.4,
  },
  h5: {
    fontWeight: 600,
    color: vgB2cLightTokens.textAndIcon.primary,
    fontSize: '1.25rem',
    lineHeight: 1.4,
  },
  h6: {
    fontWeight: 600,
    color: vgB2cLightTokens.textAndIcon.primary,
    fontSize: '1rem',
    lineHeight: 1.4,
  },
  body1: {
    color: vgB2cLightTokens.textAndIcon.primary,
    fontSize: '1rem',
    lineHeight: 1.5,
  },
  body2: {
    color: vgB2cLightTokens.textAndIcon.secondary,
    fontSize: '0.875rem',
    lineHeight: 1.5,
  },
  button: {
    fontWeight: 500,
    textTransform: 'none' as const,
  },
  caption: {
    color: vgB2cLightTokens.textAndIcon.secondary,
    fontSize: '0.75rem',
    lineHeight: 1.4,
  },
  overline: {
    color: vgB2cLightTokens.textAndIcon.secondary,
    fontSize: '0.75rem',
    fontWeight: 500,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
  },
};

