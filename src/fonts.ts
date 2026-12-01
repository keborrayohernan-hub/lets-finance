/**
 * Aileron, the typeface used throughout the Figma file (free, CC0 / public domain).
 * The .ttf files in assets/fonts were converted from Fontsource's @fontsource/aileron@5.3.0
 * (latin subset): Light 300, Regular 400, SemiBold 600, Bold 700.
 */
export const fontFiles: Record<string, number> = {
  'Aileron-Regular': require('../assets/fonts/Aileron-Regular.ttf'),
  'Aileron-Light': require('../assets/fonts/Aileron-Light.ttf'),
  'Aileron-SemiBold': require('../assets/fonts/Aileron-SemiBold.ttf'),
  'Aileron-Bold': require('../assets/fonts/Aileron-Bold.ttf'),
};

export const hasAileron = Object.keys(fontFiles).length > 0;
