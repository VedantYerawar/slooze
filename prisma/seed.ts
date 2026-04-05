import { PrismaClient, Role, Country } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';

const pool = new Pool({ connectionString: process.env.DATABASE_URL || 'postgresql://postgres:Vay%401234@localhost:5432/slooze' });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clean existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.paymentMethod.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // ── Users ──────────────────────────────────────────────
  const admin = await prisma.user.create({
    data: {
      email: 'admin@slooze.com',
      password: hashedPassword,
      name: 'Admin User',
      role: Role.ADMIN,
      country: Country.INDIA,
    },
  });

  const manager = await prisma.user.create({
    data: {
      email: 'manager@slooze.com',
      password: hashedPassword,
      name: 'Manager User',
      role: Role.MANAGER,
      country: Country.INDIA,
    },
  });

  const member = await prisma.user.create({
    data: {
      email: 'member@slooze.com',
      password: hashedPassword,
      name: 'Member User',
      role: Role.MEMBER,
      country: Country.INDIA,
    },
  });

  const americanUser = await prisma.user.create({
    data: {
      email: 'american@slooze.com',
      password: hashedPassword,
      name: 'American User',
      role: Role.ADMIN,
      country: Country.AMERICA,
    },
  });

  // ── Indian Restaurants ─────────────────────────────────
  const tandooriPalace = await prisma.restaurant.create({
    data: {
      name: 'Tandoori Palace',
      country: Country.INDIA,
      menuItems: {
        create: [
          { name: 'Butter Chicken', description: 'Creamy tomato-based curry with tender chicken', price: 350 },
          { name: 'Paneer Tikka', description: 'Grilled cottage cheese with spices', price: 280 },
          { name: 'Biryani', description: 'Fragrant basmati rice with aromatic spices', price: 320 },
          { name: 'Naan Bread', description: 'Fresh tandoori-baked flatbread', price: 60 },
        ],
      },
    },
  });

  const spiceGarden = await prisma.restaurant.create({
    data: {
      name: 'Spice Garden',
      country: Country.INDIA,
      menuItems: {
        create: [
          { name: 'Masala Dosa', description: 'Crispy crepe with spiced potato filling', price: 180 },
          { name: 'Chole Bhature', description: 'Spiced chickpeas with fried bread', price: 200 },
          { name: 'Dal Makhani', description: 'Slow-cooked black lentils in butter', price: 250 },
          { name: 'Gulab Jamun', description: 'Sweet milk dumplings in sugar syrup', price: 120 },
        ],
      },
    },
  });

  // ── American Restaurants ───────────────────────────────
  const burgerBarn = await prisma.restaurant.create({
    data: {
      name: 'Burger Barn',
      country: Country.AMERICA,
      menuItems: {
        create: [
          { name: 'Classic Cheeseburger', description: 'Angus beef patty with cheddar cheese', price: 12.99 },
          { name: 'BBQ Bacon Burger', description: 'Smoky BBQ sauce with crispy bacon', price: 14.99 },
          { name: 'Loaded Fries', description: 'Fries topped with cheese, bacon, and jalapeños', price: 8.99 },
          { name: 'Milkshake', description: 'Hand-spun vanilla or chocolate', price: 6.99 },
        ],
      },
    },
  });

  const pizzaParlor = await prisma.restaurant.create({
    data: {
      name: 'Pizza Parlor',
      country: Country.AMERICA,
      menuItems: {
        create: [
          { name: 'Pepperoni Pizza', description: 'Classic pepperoni with mozzarella', price: 16.99 },
          { name: 'Margherita Pizza', description: 'Fresh tomato, mozzarella, and basil', price: 14.99 },
          { name: 'Caesar Salad', description: 'Romaine lettuce with parmesan and croutons', price: 9.99 },
          { name: 'Garlic Knots', description: 'Fresh-baked with garlic butter', price: 5.99 },
        ],
      },
    },
  });

  // ── Payment Methods (for Admin) ─────────────────
  await prisma.paymentMethod.create({
    data: {
      type: 'CREDIT_CARD',
      last4: '4242',
      userId: admin.id,
    },
  });

  await prisma.paymentMethod.create({
    data: {
      type: 'UPI',
      last4: '9876',
      userId: admin.id,
    },
  });

  console.log('✅ Seed data created successfully!');
  console.log(`   👤 Admin:    admin@slooze.com    / password123 (India)`);
  console.log(`   👤 Manager:  manager@slooze.com  / password123 (India)`);
  console.log(`   👤 Member:   member@slooze.com   / password123 (India)`);
  console.log(`   👤 American: american@slooze.com / password123 (America)`);
  console.log(`   🍽️  4 restaurants with 16 menu items`);
  console.log(`   💳 2 payment methods for admin`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
