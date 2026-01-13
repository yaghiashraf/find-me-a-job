import { prisma } from '../../lib/prisma';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid2';
import { Box, Chip, Container, Stack } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';

// Force dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    orderBy: { postedAt: 'desc' },
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Available Jobs
        </Typography>
        <Button variant="outlined">Filter Jobs</Button>
      </Box>

      <Grid container spacing={3}>
        {jobs.map((job) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { boxShadow: 6 } }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="div" gutterBottom fontWeight="bold">
                  {job.title}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                  <Chip icon={<BusinessIcon fontSize="small" />} label={job.company} size="small" variant="outlined" />
                  <Chip icon={<LocationOnIcon fontSize="small" />} label={job.location} size="small" variant="outlined" />
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {job.description.substring(0, 120)}...
                </Typography>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button size="small" variant="contained" fullWidth>Apply Now</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
