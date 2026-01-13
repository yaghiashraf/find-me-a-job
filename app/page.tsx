import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { Box, Container } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Find Your Dream Job
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom color="text.secondary">
          Smart matching for your next career move.
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button variant="contained" size="large" component={Link} href="/jobs">
            Browse Jobs
          </Button>
        </Box>
      </Box>
    </Container>
  );
}