import type { PaletteOptions } from '@mui/material/styles';

import { COLORS } from '@constants';

/* Custom Palette */
export const palette: PaletteOptions = {
    // TODO: Add necessary colors here
    primary: {
        main: COLORS.PRIMARY.MAIN,
    },
    secondary: {
        main: COLORS.SECONDARY.MAIN,
    },
    background: {
        default: COLORS.BACKGROUND.DEFAULT,
    },
    text: {
        primary: COLORS.TEXT.PRIMARY,
        secondary: COLORS.TEXT.SECONDARY,
    },
};
