import COLORS from '@constants/COLORS';

export interface ThemeColors {
  // Links, checkmarks, selected outlines and the text cursor
  accent: string;
  background: string;
  // Buttons and cards that sit flat on the background
  surface: string;
  // Translucent fills, e.g. icon circles and segmented controls
  surface_200: string;
  // Stronger fills and hairline separators
  surface_300: string;
  // Raised elements, white in light mode: menus, popups, home buttons
  card: string;
  // Incoming message bubbles and the chat input
  bubble: string;
  // The quoted message above a reply, quieter than a bubble
  quote: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  placeholder: string;
  border: string;
  error: string;
}

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
}

const LIGHT_COLORS: ThemeColors = {
  accent: COLORS.BUTTON_BLUE,
  background: COLORS.BEIGE,
  surface: '#f5f5f5',
  surface_200: COLORS.WHITE_200,
  surface_300: COLORS.WHITE_300,
  card: COLORS.WHITE,
  bubble: COLORS.BEIGE_200,
  quote: COLORS.BEIGE_200,
  text: COLORS.BLACK,
  textSecondary: COLORS.GRAY_200,
  textTertiary: COLORS.LIGHTGRAY_200,
  placeholder: COLORS.LIGHTGRAY_100,
  border: COLORS.LIGHTGRAY,
  error: '#B00020'
};

// An espresso black background like the splash screen, with neutral greys
// for cards and text so only the background is warm
const DARK_COLORS: ThemeColors = {
  // White links, checkmarks and outlines on dark
  accent: COLORS.WHITE,
  background: '#16120f',
  surface: '#1e1e1e',
  surface_200: '#ffffff1a',
  surface_300: '#ffffff33',
  card: '#1e1e1e',
  bubble: '#292929',
  quote: '#1e1e1e',
  text: COLORS.WHITE,
  textSecondary: '#b8b8b8',
  textTertiary: '#8f8f8f',
  placeholder: '#666666',
  border: '#383838',
  error: '#cf6679'
};

export const lightTheme: Theme = { dark: false, colors: LIGHT_COLORS };

export const darkTheme: Theme = { dark: true, colors: DARK_COLORS };
