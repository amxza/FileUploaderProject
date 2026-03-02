// script.js
import { prisma } from './lib/prisma.js';

async function main() {
  const user = await prisma.user.upsert({
    data: {
      name: 'Alice',
      email: 'alice@prisma.io',
      password: 'password123'
    },
  });
  console.log(user);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });