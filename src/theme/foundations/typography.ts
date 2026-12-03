import type {
    TypographyOptions,
    TypographyUtils,
} from '@mui/material/styles/createTypography';

import { HTML_FONT_SIZE, TYPOGRAPHY } from '@constants';

/* Custom px to rem function */
const typographyUtil: TypographyUtils = {
    /**
     * Converts a pixel value to rem units.
     * @param px - The pixel value to convert.
     * @returns The equivalent value in rem units as a string.
     */
    pxToRem: (px: number) => `${px / HTML_FONT_SIZE}` + 'rem',
};

// TODO: Add the necessary typographies here.
/**
 * Creates a typography block with various styles
 * @param theme - Theme object to access the breakpoints.
 * @returns The function returns a TypographyOptions object, which includes various typography settings,
 */
const typographyStyle = (): TypographyOptions => ({
    fontFamily: TYPOGRAPHY.FONT_FAMILY,
    htmlFontSize: HTML_FONT_SIZE,

    h1: {
        fontSize: typographyUtil.pxToRem(TYPOGRAPHY.FONT_SIZES.H1),
        fontWeight: TYPOGRAPHY.FONT_WEIGHTS.BOLD,
        lineHeight: typographyUtil.pxToRem(TYPOGRAPHY.LINE_HEIGHTS.H1),
    },
    h2: {
        fontSize: typographyUtil.pxToRem(TYPOGRAPHY.FONT_SIZES.H2),
        fontWeight: TYPOGRAPHY.FONT_WEIGHTS.BOLD,
        lineHeight: typographyUtil.pxToRem(TYPOGRAPHY.LINE_HEIGHTS.H2),
    },
    h3: {
        fontSize: typographyUtil.pxToRem(TYPOGRAPHY.FONT_SIZES.H3),
        fontWeight: TYPOGRAPHY.FONT_WEIGHTS.REGULAR,
        lineHeight: typographyUtil.pxToRem(TYPOGRAPHY.LINE_HEIGHTS.H3),
    },
    body1: {
        fontSize: typographyUtil.pxToRem(TYPOGRAPHY.FONT_SIZES.BODY1),
        fontWeight: TYPOGRAPHY.FONT_WEIGHTS.REGULAR,
        lineHeight: typographyUtil.pxToRem(TYPOGRAPHY.LINE_HEIGHTS.BODY1),
    },
    button: {
        fontSize: typographyUtil.pxToRem(TYPOGRAPHY.FONT_SIZES.BUTTON),
        fontWeight: TYPOGRAPHY.FONT_WEIGHTS.REGULAR,
        lineHeight: typographyUtil.pxToRem(TYPOGRAPHY.LINE_HEIGHTS.BUTTON),
        textTransform: TYPOGRAPHY.BUTTON_TEXT_TRANSFORM,
    },
});

export const typography = { typographyStyle, typographyUtil };
