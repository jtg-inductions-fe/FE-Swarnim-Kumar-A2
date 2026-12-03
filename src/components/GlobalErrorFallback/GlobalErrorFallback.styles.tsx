import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const FallbackWrapper = styled(Box)(({ theme }) => ({
    padding: theme.spacing(2),
    textAlign: 'center',
}));

const ErrorMessage = styled(Typography)({
    overflowWrap: 'anywhere',
});

export { FallbackWrapper, ErrorMessage };
