import { useParams } from 'react-router';

import { StyledBigButton } from 'components/Button/Button.styles';

import { Place } from '@mui/icons-material';
import {
    Box,
    Container,
    Divider,
    Link,
    Stack,
    Typography,
} from '@mui/material';

import { useGetUserByUsernameQuery } from '@store';

import { ProfileAvatar, ProfileCard, StatBox } from './Profile.styles';

const Profile = () => {
    const { username } = useParams<{ username: string }>();
    const { data: user } = useGetUserByUsernameQuery(username ?? '', {
        skip: !username,
    });

    if (!user) {
        return null;
    }

    const blogUrl = user.blog ? user.blog : null;

    return (
        <Container maxWidth="md">
            <ProfileCard variant="outlined">
                <Stack spacing={3}>
                    <Stack
                        direction={'row'}
                        alignItems={'center'}
                        justifyContent="space-between"
                        spacing={3}
                    >
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <ProfileAvatar
                                src={user.avatar_url}
                                alt={user.login}
                            />
                            <Stack>
                                <Typography variant="h5">
                                    {user.name || user.login}
                                </Typography>
                                {user.location && (
                                    <Typography
                                        variant="body2"
                                        alignItems={'center'}
                                    >
                                        <Place fontSize="small" />
                                        {user.location}
                                    </Typography>
                                )}
                            </Stack>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={2}
                            alignItems={'center'}
                        >
                            <StatBox variant="outlined">
                                <Stack alignItems="center">
                                    <Typography variant="body1">
                                        {user.followers}
                                    </Typography>
                                    <Typography variant="body2">
                                        Followers
                                    </Typography>
                                </Stack>
                            </StatBox>
                            <StatBox variant="outlined">
                                <Stack alignItems="center">
                                    <Typography variant="body1">
                                        {user.following}
                                    </Typography>
                                    <Typography variant="body2">
                                        Following
                                    </Typography>
                                </Stack>
                            </StatBox>
                            <Link
                                href={user.html_url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <StyledBigButton color="primary">
                                    View <br /> Profile
                                </StyledBigButton>
                            </Link>
                        </Stack>
                    </Stack>

                    <Stack spacing={2} divider={<Divider flexItem />}>
                        {user.bio && (
                            <Typography variant="body1">{user.bio}</Typography>
                        )}
                        {user.email && (
                            <Box>
                                <Typography>
                                    Email:
                                    <Link
                                        href={`mailto:${user.email}`}
                                        color="secondary.main"
                                        margin={1}
                                    >
                                        {user.email}
                                    </Link>
                                </Typography>
                            </Box>
                        )}
                        {blogUrl && (
                            <Box>
                                <Typography>
                                    Blog:
                                    <Link
                                        href={`https://${blogUrl}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        color="secondary.main"
                                        margin={1}
                                    >
                                        {user.blog}
                                    </Link>
                                </Typography>
                            </Box>
                        )}
                    </Stack>
                </Stack>
            </ProfileCard>
        </Container>
    );
};

export { Profile };
