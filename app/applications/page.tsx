import { prisma } from '../../lib/prisma';
import Typography from '@mui/material/Typography';
import { Box, Paper, Container, Chip, Stack, Button } from '@mui/material';
import Grid from '@mui/material/Grid2';
import EventIcon from '@mui/icons-material/Event';

export const dynamic = 'force-dynamic';

export default async function ApplicationsPage() {
  const user = await prisma.user.findUnique({
    where: { email: 'demo@example.com' },
  });

  if (!user) return <Typography>User not found</Typography>;

  const applications = await prisma.application.findMany({
    where: { userId: user.id },
    include: { job: true },
    orderBy: { createdAt: 'desc' },
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'accepted': return 'success';
      case 'rejected': return 'error';
      case 'interview': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
        My Applications
      </Typography>
      
      {applications.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography>You haven't applied to any jobs yet.</Typography>
            <Button variant="contained" href="/jobs" sx={{ mt: 2 }}>Browse Jobs</Button>
        </Paper>
      ) : (
        <Grid container spacing={2}>
            {applications.map((app) => (
              <Grid size={{ xs: 12 }} key={app.id}>
                <Paper variant="outlined" sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                    <Box>
                        <Typography variant="h6" fontWeight="bold">{app.job.title}</Typography>
                        <Typography color="text.secondary">{app.job.company}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                         <Stack direction="row" alignItems="center" spacing={1} color="text.secondary">
                            <EventIcon fontSize="small" />
                            <Typography variant="body2">
                                Applied: {app.createdAt.toLocaleDateString()}
                            </Typography>
                         </Stack>
                         <Chip 
                            label={app.status.toUpperCase()} 
                            color={getStatusColor(app.status) as any} 
                            size="small" 
                            variant="filled"
                            sx={{ fontWeight: 'bold' }}
                         />
                         <Button variant="text" size="small">View Details</Button>
                    </Box>
                </Paper>
              </Grid>
            ))}
        </Grid>
      )}
    </Container>
  );
}
