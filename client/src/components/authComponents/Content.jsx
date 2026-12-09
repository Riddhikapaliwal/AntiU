import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';

const items = [
  {
    icon: <SchoolRoundedIcon sx={{ color: '#5267DF' }} />,
    title: 'Learn from real people',
    description:
      'Discover students with skills you want to learn and gain practical knowledge through peer-to-peer learning.',
  },
  {
    icon: <SwapHorizRoundedIcon sx={{ color: '#5267DF' }} />,
    title: 'Exchange skills, not money',
    description:
      'Share what you know and learn something new in return. Turn your existing skills into new opportunities.',
  },
  {
    icon: <GroupsRoundedIcon sx={{ color: '#5267DF' }} />,
    title: 'Connect with your community',
    description:
      'Meet like-minded students, explore their experiences, and build meaningful learning connections.',
  },
  {
    icon: <AutoAwesomeRoundedIcon sx={{ color: '#5267DF' }} />,
    title: 'Grow together',
    description:
      'Showcase your projects, share your progress, and discover new possibilities through collaborative learning.',
  },
];

export default function Content() {
  return (
    <Stack
      sx={{
        flexDirection: 'column',
        alignSelf: 'center',
        gap: 4,
        maxWidth: 450,
        px: { xs: 2, md: 0 },
      }}
    >
      {/* LoopOUT Branding */}
      <Box sx={{ display: { xs: 'none', md: 'block' }, mb: 1 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            letterSpacing: '-1.5px',
            color: 'text.primary',
          }}
        >
          Loop
          <Box
            component="span"
            sx={{ color: '#5267DF' }}
          >
            OUT
          </Box>
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            mt: 1,
            color: 'text.secondary',
            fontWeight: 500,
          }}
        >
          Learn together. Grow together.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 2,
            color: 'text.secondary',
            lineHeight: 1.7,
          }}
        >
          A community where your knowledge has value,
          your curiosity finds direction, and every
          connection creates an opportunity to grow.
        </Typography>
      </Box>

      {/* Platform Features */}
      {items.map((item) => (
        <Stack
          key={item.title}
          direction="row"
          sx={{
            gap: 2,
            alignItems: 'flex-start',
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              bgcolor: (theme) =>
                theme.palette.mode === 'dark'
                  ? 'rgba(82, 103, 223, 0.12)'
                  : 'rgba(82, 103, 223, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: '#5267DF',
            }}
          >
            {item.icon}
          </Box>

          <Box>
            <Typography
              gutterBottom
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                fontSize: 15,
              }}
            >
              {item.title}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                lineHeight: 1.65,
                fontSize: 13,
              }}
            >
              {item.description}
            </Typography>
          </Box>
        </Stack>
      ))}
    </Stack>
  );
}