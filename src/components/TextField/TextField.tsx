import { alpha, styled } from '@mui/material/styles';
import MuiTextField from '@mui/material/TextField';

export const TextField = styled(MuiTextField)(({ theme }) => ({
    width: '100%',
    maxWidth: '600px',

    '& .MuiOutlinedInput-root': {
        color: theme.palette.text.primary,
        backgroundColor: alpha(theme.palette.common.black, 0.5),
        borderRadius: theme.shape.borderRadius,
        '&:hover': {
            backgroundColor: theme.palette.common.black,
        },
    },
}));
