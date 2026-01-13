'use client';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { Box } from '@mui/material';

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
            FindMeAJob
          </Link>
        </Typography>
        <Box>
          <Button color="inherit" component={Link} href="/jobs">Jobs</Button>
          <Button color="inherit" component={Link} href="/profile">Profile</Button>
          <Button color="inherit" component={Link} href="/applications">Applications</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
