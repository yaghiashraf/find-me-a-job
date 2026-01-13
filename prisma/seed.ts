import { PrismaClient } from '@prisma/client'
import dotenv from 'dotenv'

dotenv.config()

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding ...')

  // Create Skills
  const skillsData = [
    { name: 'Python', category: 'Backend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'SQL', category: 'Database' },
    { name: 'Product Management', category: 'Business' },
  ]

  for (const s of skillsData) {
    await prisma.skill.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    })
  }

  // Create Jobs
  const jobsData = [
    {
      title: 'Senior Frontend Engineer',
      company: 'TechCorp',
      location: 'Remote',
      remoteType: 'Remote',
      description: 'We are looking for a React expert to lead our frontend team.',
      salaryMin: 120000,
      salaryMax: 160000,
      sourceUrl: 'https://example.com/jobs/1',
    },
    {
      title: 'Backend Developer',
      company: 'DataSystems',
      location: 'New York, NY',
      remoteType: 'Hybrid',
      description: 'Python and SQL experience required. Building scalable APIs.',
      salaryMin: 100000,
      salaryMax: 140000,
      sourceUrl: 'https://example.com/jobs/2',
    },
    {
      title: 'Product Manager',
      company: 'Innovate Inc',
      location: 'San Francisco, CA',
      remoteType: 'Onsite',
      description: 'Lead the roadmap for our new AI product.',
      salaryMin: 130000,
      salaryMax: 180000,
      sourceUrl: 'https://example.com/jobs/3',
    },
  ]

  for (const j of jobsData) {
    await prisma.job.create({
      data: j,
    })
  }

  // Create a Demo User
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      profile: {
        create: {
          headline: 'Full Stack Developer',
          summary: 'Passionate about building great products.',
          location: 'Remote',
          targetTitles: 'Software Engineer,Full Stack Developer',
        },
      },
    },
  })

  console.log(`Created user with id: ${user.id}`)
  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
