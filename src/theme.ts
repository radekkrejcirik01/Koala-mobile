import COLORS from '@constants/COLORS';

export interface ThemeColors {
  primary: string;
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
  primary: '#6200ee',
  accent: COLORS.BUTTON_BLUE,
  background: COLORS.WHITE,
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

// One blue violet grey background for every background choice, like the
// splash screen, with lighter blue violet greys for cards and text
const DARK_COLORS: ThemeColors = {
  primary: '#bb86fc',
  // White links, checkmarks and outlines on dark
  accent: COLORS.WHITE,
  background: '#2f2f46',
  surface: '#3b3b54',
  surface_200: '#ffffff1a',
  surface_300: '#ffffff33',
  card: '#3b3b54',
  bubble: '#474762',
  quote: '#3b3b54',
  text: COLORS.WHITE,
  textSecondary: '#d0d0e1',
  textTertiary: '#acacc3',
  placeholder: '#8787a1',
  border: '#5a5a77',
  error: '#cf6679'
};

const light = (background: string): Theme => ({
  dark: false,
  colors: { ...LIGHT_COLORS, background }
});

export const lightTheme = light(COLORS.WHITE);
export const beigeTheme = light(COLORS.BEIGE);

export const darkTheme: Theme = { dark: true, colors: DARK_COLORS };
