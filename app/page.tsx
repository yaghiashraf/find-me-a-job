import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { Box, Container, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';
import SearchIcon from '@mui/icons-material/Search';
import DescriptionIcon from '@mui/icons-material/Description';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function Home() {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          borderRadius: { xs: 0, md: 4 },
          mb: 6,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
            Find Your Dream Job Today
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Connect with top employers and opportunities that match your skills.
          </Typography>
          <Link href="/jobs" passHref legacyBehavior>
            <Button variant="contained" color="secondary" size="large" sx={{ py: 1.5, px: 4, fontSize: '1.1rem' }}>
              Browse Open Positions
            </Button>
          </Link>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom sx={{ mb: 6 }}>
          How It Works
        </Typography>
        <Grid container spacing={4}>
          {[
            {
              icon: <SearchIcon fontSize="large" color="primary" />,
              title: "Search Jobs",
              desc: "Browse through thousands of job listings from top companies.",
            },
            {
              icon: <DescriptionIcon fontSize="large" color="primary" />,
              title: "Create Profile",
              desc: "Build a professional profile to showcase your skills and experience.",
            },
            {
              icon: <CheckCircleIcon fontSize="large" color="primary" />,
              title: "Get Hired",
              desc: "Apply with a single click and track your application status.",
            },
          ].map((feature, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Paper sx={{ p: 4, textAlign: 'center', height: '100%' }} elevation={0}>
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  {feature.title}
                </Typography>
                <Typography color="text.secondary">
                  {feature.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}