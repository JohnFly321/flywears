# FlyWears

FlyWears is an online fashion marketplace for browsing clothing, bags, shoes, and accessories from independent sellers. Shoppers can explore product collections, view item details, save favorites, and manage items in a cart.

## Platform features

- Product discovery across fashion categories and collections
- Product pages with seller, price, image, and item details
- Shopper accounts, favorites, and cart workflows
- Seller storefront and product-management workflows
- Order checkout with Paystack
- Product image uploads

## Technology

- Next.js, React, and TypeScript
- Tailwind CSS
- Clerk authentication
- Prisma with MongoDB
- Paystack payments
- UploadThing file uploads

## Run locally

1. Install Node.js and npm.
2. Install project dependencies with `npm install`.
3. Create a local `.env.local` file with the credentials required for MongoDB, Clerk, UploadThing, and Paystack. Do not commit this file.
4. Generate the Prisma client with `npx prisma generate`.
5. Start the development server with `npm run dev`.
6. Open `http://localhost:3000`.

The Prisma schema uses MongoDB. Configure `DATABASE_URL` for your database before running database-backed features. The optional product-description helper also requires its configured provider key.

## Available scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.
- `npm run prisma:seed` runs the database seed script.

## Deployment

Set production credentials in your hosting provider’s environment settings. Use HTTPS, verify the payment callback configuration, and test buyer and seller journeys with non-production accounts before launch.
