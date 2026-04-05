# Slooze Backend API

This is the backend service for the Slooze food ordering application. It is built with **NestJS**, **GraphQL (Code First)**, **Prisma (v7)**, and **PostgreSQL**. The application features Role-Based Access Control (RBAC) and country-based data isolation.

## Prerequisites
- Node.js (v18+)
- PostgreSQL server running on `localhost:5432`

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Ensure and customize your `.env` file at the root. Example:
   ```env
   DATABASE_URL="postgresql://postgres:Vay@1234@localhost:5432/slooze"
   JWT_SECRET="slooze-super-secret-key-2024"
   JWT_EXPIRES_IN="7d"
   ```

3. **Database Setup**
   Ensure a PostgreSQL database named `slooze` exists. Then push the schema:
   ```bash
   npx prisma db push
   npx prisma generate
   ```

4. **Seed the Database**
   Populates test users, restaurants, menu items, and payment methods.
   ```bash
   npx ts-node prisma/seed.ts
   ```

## Running the App

```bash
# development
npm run start

# watch mode
npm run start:dev
```

## GraphQL Playground
Once the server is running, navigate to:
**http://localhost:3000/graphql**

### Seed Data Credentials

- **Admin (India):** `admin@slooze.com` / `password123`
- **Manager (India):** `manager@slooze.com` / `password123`
- **Member (India):** `member@slooze.com` / `password123`
- **Member (America):** `american@slooze.com` / `password123`

*Note: Indian members cannot query or view American restaurants/menus.*
