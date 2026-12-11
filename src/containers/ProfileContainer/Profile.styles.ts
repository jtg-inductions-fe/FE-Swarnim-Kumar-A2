import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import { alpha, styled } from '@mui/material/styles';

const ProfileCard = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(4),
    margin: theme.spacing(10),
    borderRadius: theme.spacing(2),
    backgroundColor: theme.palette.primary.main,
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.spacing(12),
    height: theme.spacing(12),
}));

const StatBox = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(1, 2),
    height: theme.spacing(15),
    borderRadius: theme.spacing(1.5),
    textAlign: 'center',
    backgroundColor: alpha(theme.palette.secondary.main, 0.8),
    color: theme.palette.text.primary,
}));

export { ProfileAvatar, ProfileCard, StatBox };
