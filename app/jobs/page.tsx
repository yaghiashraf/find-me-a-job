import { prisma } from '../../lib/prisma';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { Box } from '@mui/material';

// Force dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    orderBy: { postedAt: 'desc' },
  });

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Available Jobs
      </Typography>
      <Grid container spacing={3}>
        {jobs.map((job) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div">
                  {job.title}
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  {job.company} - {job.location}
                </Typography>
                <Typography variant="body2">
                  {job.description}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">Apply Now</Button>
                <Button size="small">Save</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
