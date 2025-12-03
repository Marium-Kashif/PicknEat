// seed.ts — populates admin, student, faculty, menu
import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();
const saltRounds = 12;

async function main() {
  // Cleanup for idempotency (dev/testing)
  await prisma.feedback.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.stock.deleteMany();
  await prisma.menu.deleteMany();
  await prisma.user.deleteMany();

  // Users
  const adminPassword = await bcrypt.hash('Admin@123', saltRounds);
  const studentPassword = await bcrypt.hash('Student@123', saltRounds);
  const facultyPassword = await bcrypt.hash('Faculty@123', saltRounds);

  const admin = await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@pickneat.local',
      password_hash: adminPassword,
      role: 'admin',
      wallet_balance: 0,
      department: 'admin',
    },
  });
  const student = await prisma.user.create({
    data: {
      name: 'Student User',
      email: 'student1@pickneat.local',
      password_hash: studentPassword,
      role: 'student',
      wallet_balance: 1000,
      department: 'CS',
    },
  });
  const faculty = await prisma.user.create({
    data: {
      name: 'Faculty User',
      email: 'faculty1@pickneat.local',
      password_hash: facultyPassword,
      role: 'faculty',
      wallet_balance: 1000,
      department: 'Math',
    },
  });

  // Menu items & stock (6-10 sample items)
  const menuItems = await prisma.menu.createMany({
    data: [
      { name: 'Classic Burger', category: 'Burger', description: 'Juicy grilled beef patty with all the fixings.', price: 350, is_available: true },
      { name: 'Chicken Burger', category: 'Burger', description: 'Crispy chicken fillet, lettuce, mayo.', price: 320, is_available: true },
      { name: 'Americano', category: 'Coffee', price: 180, is_available: true },
      { name: 'Espresso', category: 'Coffee', price: 150, is_available: true },
      { name: 'Chocolate Donut', category: 'Donuts', price: 120, is_available: true },
      { name: 'Vanilla Donut', category: 'Donuts', price: 110, is_available: true },
      { name: 'Chicken Alfredo Pasta', category: 'Pasta', price: 450, is_available: true },
      { name: 'Veggie Pasta', category: 'Pasta', price: 410, is_available: true }
    ]
  });
  const allMenus = await prisma.menu.findMany();
  // Stock for each menu
  await Promise.all(
    allMenus.map((item, i) => prisma.stock.create({
      data: {
        item_id: item.item_id,
        quantity: 50 - i*2 // Sample stock value
      }
    }))
  );

  console.log('Seeded users, menu, and stock!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
