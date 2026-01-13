'use client';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { Box, Container } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';

export default function Navbar() {
  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0', bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <WorkIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: 'primary.main' }} />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: 'primary.main',
              textDecoration: 'none',
              flexGrow: 1,
            }}
          >
            <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>
              FindMeAJob
            </Link>
          </Typography>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button component={Link} href="/jobs" color="inherit">
              Jobs
            </Button>
            <Button component={Link} href="/applications" color="inherit">
              Applications
            </Button>
            <Button component={Link} href="/profile" variant="outlined" color="primary">
              Profile
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
