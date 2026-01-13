import { prisma } from '../../lib/prisma';
import Typography from '@mui/material/Typography';
import { Box, Paper, TextField, Button } from '@mui/material';
import { revalidatePath } from 'next/cache';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await prisma.user.findUnique({
    where: { email: 'demo@example.com' },
    include: { profile: true },
  });

  if (!user || !user.profile) {
    return <Typography>User seeded data not found. Please run seed.</Typography>;
  }

  async function updateProfile(formData: FormData) {
    'use server';
    const headline = formData.get('headline') as string;
    const summary = formData.get('summary') as string;
    
    if (user) {
        await prisma.profile.update({
            where: { userId: user.id },
            data: { headline, summary }
        });
        revalidatePath('/profile');
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>My Profile</Typography>
      <Paper sx={{ p: 3, maxWidth: 600 }}>
        <Typography variant="h6">{user.name}</Typography>
        <Typography color="textSecondary" gutterBottom>{user.email}</Typography>
        
        <form action={updateProfile} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <TextField 
                label="Headline" 
                name="headline" 
                defaultValue={user.profile.headline || ''} 
                fullWidth 
            />
            <TextField 
                label="Summary" 
                name="summary" 
                defaultValue={user.profile.summary || ''} 
                multiline 
                rows={4} 
                fullWidth 
            />
            <Button type="submit" variant="contained">Save Changes</Button>
        </form>
      </Paper>
    </Box>
  );
}
