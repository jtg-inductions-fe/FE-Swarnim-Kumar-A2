import type { Components } from '@mui/material/styles';

// Local Font files
import InterBoldTTF from '@assets/fonts/inter/Inter_18pt-Bold.ttf';
import InterLightTTF from '@assets/fonts/inter/Inter_18pt-Light.ttf';
import InterMediumTTF from '@assets/fonts/inter/Inter_18pt-Medium.ttf';
import InterBoldWOFF2 from '@assets/fonts/inter/Inter-Bold.woff2';
import InterLightWOFF2 from '@assets/fonts/inter/Inter-Light.woff2';
import InterMediumWOFF2 from '@assets/fonts/inter/Inter-Medium.woff2';
import InterRegularTTF from '@assets/fonts/inter/inter-regular.ttf';
import InterRegularWOFF2 from '@assets/fonts/inter/inter-regular.woff2';
import { TYPOGRAPHY } from '@constants';

const createFontFaceDeclaration = (
    fontWeight: number,
    woff2Source: string,
    ttfSource: string,
) => `
    @font-face {
        font-display: swap;
        font-family: '${TYPOGRAPHY.FONT_FAMILY}';
        font-style: normal;
        font-weight: ${fontWeight};
        src: url(${woff2Source}) format('woff2'),
             url(${ttfSource}) format('truetype');
    }
`;

const fontFaceDeclarations = [
    createFontFaceDeclaration(
        TYPOGRAPHY.FONT_WEIGHTS.LIGHT,
        InterLightWOFF2,
        InterLightTTF,
    ),
    createFontFaceDeclaration(
        TYPOGRAPHY.FONT_WEIGHTS.REGULAR,
        InterRegularWOFF2,
        InterRegularTTF,
    ),
    createFontFaceDeclaration(
        TYPOGRAPHY.FONT_WEIGHTS.MEDIUM,
        InterMediumWOFF2,
        InterMediumTTF,
    ),
    createFontFaceDeclaration(
        TYPOGRAPHY.FONT_WEIGHTS.BOLD,
        InterBoldWOFF2,
        InterBoldTTF,
    ),
].join('\n');

export const components: Components = {
    MuiCssBaseline: {
        styleOverrides: `
            html {
                font-size: ${TYPOGRAPHY.HTML_FONT_SIZE_PERCENT};
            }
            ${fontFaceDeclarations}
        `,
    },
};
