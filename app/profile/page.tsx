import { prisma } from '../../lib/prisma';
import Typography from '@mui/material/Typography';
import { Box, Paper, TextField, Button, Container, Avatar, Divider } from '@mui/material';
import { revalidatePath } from 'next/cache';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await prisma.user.findUnique({
    where: { email: 'demo@example.com' },
    include: { profile: true },
  });

  if (!user || !user.profile) {
    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
             <Typography>User seeded data not found. Please run seed.</Typography>
        </Container>
    );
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
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={0} variant="outlined" sx={{ p: 4, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <Avatar sx={{ width: 80, height: 80, mr: 3, bgcolor: 'primary.main', fontSize: '2rem' }}>
                {user.name.charAt(0)}
            </Avatar>
            <Box>
                <Typography variant="h4" fontWeight="bold">{user.name}</Typography>
                <Typography color="text.secondary">{user.email}</Typography>
            </Box>
        </Box>

        <Divider sx={{ mb: 4 }} />

        <Typography variant="h6" gutterBottom>Edit Profile</Typography>
        <form action={updateProfile} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <TextField 
                label="Professional Headline" 
                name="headline" 
                defaultValue={user.profile.headline || ''} 
                fullWidth 
                variant="outlined"
                helperText="e.g. Senior Software Engineer"
            />
            <TextField 
                label="About You" 
                name="summary" 
                defaultValue={user.profile.summary || ''} 
                multiline 
                rows={6} 
                fullWidth 
                variant="outlined"
            />
            <Box sx={{ display: 'flex', justifySelf: 'flex-end' }}>
                <Button type="submit" variant="contained" size="large" sx={{ minWidth: 150 }}>
                    Save Changes
                </Button>
            </Box>
        </form>
      </Paper>
    </Container>
  );
}
