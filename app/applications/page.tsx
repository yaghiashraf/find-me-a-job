import { prisma } from '../../lib/prisma';
import Typography from '@mui/material/Typography';
import { Box, List, ListItem, ListItemText, Paper } from '@mui/material';

export const dynamic = 'force-dynamic';

export default async function ApplicationsPage() {
  const user = await prisma.user.findUnique({
    where: { email: 'demo@example.com' },
  });

  if (!user) return <Typography>User not found</Typography>;

  const applications = await prisma.application.findMany({
    where: { userId: user.id },
    include: { job: true },
  });

  return (
    <Box>
      <Typography variant="h4" gutterBottom>My Applications</Typography>
      {applications.length === 0 ? (
        <Typography>No applications yet.</Typography>
      ) : (
        <Paper>
          <List>
            {applications.map((app) => (
              <ListItem key={app.id} divider>
                <ListItemText 
                  primary={app.job.title} 
                  secondary={`Status: ${app.status} - Applied on ${app.createdAt.toLocaleDateString()}`} 
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  );
}
