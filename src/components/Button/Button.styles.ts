import { Button, styled } from '@mui/material';

import { COLORS } from '@constants';

const ButtonWrapper = styled(Button)(() => ({
    width: 50,
    backgroundColor: COLORS.SECONDARY.MAIN,
}));

export { ButtonWrapper };
