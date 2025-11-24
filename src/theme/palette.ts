import { vgB2cLight } from '@vg-hvac-iot/design-tokens/dist-sd/vg-b2c-light/vgB2cLight';
import { vgB2cGlobals } from '@vg-hvac-iot/design-tokens/dist-sd/vg-b2c-globals/vgB2cGlobals';
import { vgB2cDark } from '@vg-hvac-iot/design-tokens/dist-sd/vg-b2c-dark/vgB2cDark';
// Export the original grouped structure - NO hardcoding, stays in sync!
export const vgB2cLightTokens = vgB2cLight;
export const vgB2cGlobalsTokens = vgB2cGlobals;
export const vgB2cDarkTokens = vgB2cDark;
// Export types
export type VgB2cLightTokens = typeof vgB2cLight;
export type VgB2cDarkTokens = typeof vgB2cDark;
export type VgB2cGlobalsTokens = typeof vgB2cGlobals;
