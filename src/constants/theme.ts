/**
 * Color palette used in the application.
 * @constant
 */
export const COLORS = {
    PRIMARY: {
        MAIN: '#272B33',
    },
    SECONDARY: {
        MAIN: '#26CD4D',
    },
    BACKGROUND: {
        DEFAULT: '#0A0C10',
    },
    TEXT: {
        PRIMARY: '#F0F3F6',
        SECONDARY: '#9EA7B3',
    },
};

export const HTML_FONT_SIZE = 10;

export const TYPOGRAPHY = {
    FONT_FAMILY: 'Inter',
    HTML_FONT_SIZE_PERCENT: '62.5%',
    FONT_WEIGHTS: {
        LIGHT: 400,
        REGULAR: 500,
        BOLD: 700,
    },
    FONT_SIZES: {
        H1: 48,
        H2: 36,
        H3: 30,
        BODY1: 16,
        BUTTON: 14,
    },
    LINE_HEIGHTS: {
        H1: 62,
        H2: 48,
        H3: 40,
        BODY1: 24,
        BUTTON: 20,
    },
    BUTTON_TEXT_TRANSFORM: 'none',
} as const;

/**
 * Scaling factor used for spacing.
 * @constant
 */
export const SCALING_FACTOR = 4;
