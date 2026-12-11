import {
    inputLabelClasses,
    ListItem,
    outlinedInputClasses,
    TextField,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

const SearchTextField = styled(TextField)(({ theme }) => ({
    width: theme.typography.pxToRem(400),
    height: theme.spacing(10),
    marginRight: 0,
    [`& .${outlinedInputClasses.root}`]: {
        height: '100%',
        backgroundColor: alpha(theme.palette.common.white, 0.8),
        '&:hover': {
            backgroundColor: theme.palette.common.white,
        },
    },
    [`& .${outlinedInputClasses.input}`]: {
        color: theme.palette.common.black,
    },
    [`& .${inputLabelClasses.root}`]: {
        color: theme.palette.common.black,
    },
}));

const SearchOption = styled(ListItem)(({ theme }) => ({
    gap: theme.spacing(2),
}));

export { SearchTextField, SearchOption };
