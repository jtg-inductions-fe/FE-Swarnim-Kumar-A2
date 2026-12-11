import { outlinedInputClasses, TextField } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledTextField = styled(TextField)(({ theme }) => ({
    width: '100%',
    maxWidth: '600px',

    [`& .${outlinedInputClasses.root}`]: {
        color: theme.palette.text.primary,
        backgroundColor: alpha(theme.palette.common.black, 0.5),
        borderRadius: theme.shape.borderRadius,
        '&:hover': {
            backgroundColor: theme.palette.common.black,
        },
    },
}));
