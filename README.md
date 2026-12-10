# FixMate

Smart Device and Home Appliance Repair Service Platform. Customers find trusted technicians, send repair requests, track jobs and pay online after the work is done.

- Live site: https://fixmate-repair-pi.vercel.app
- Server repository: https://github.com/mdrakibulislamhp2022-jpg/fixmate-server

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@fixmate.com | Admin1234 |
| Technician | tech1@fixmate.com | Test1234 |
| Customer | customer1@gmail.com | Test1234 |

Stripe is in test mode. Test card: 4242 4242 4242 4242, any future date, any CVC.

## Features

- Public pages: home, services with server-side search, filter and sort, service details, about, custom 404
- Customer: repair requests, My Bookings, cancel while requested, Stripe payment after completion, payment history
- Technician: add, edit and delete services with image upload, request status pipeline, stats and charts
- Admin: stats and charts, manage users and roles, approve services, all bookings, transactions
- BetterAuth login with three roles, protected dashboards, profile update with photo
- Toasts, loading skeletons, empty states, confirmation modals, responsive design

## npm packages

next, react, react-dom, better-auth, mongodb, jsonwebtoken, tailwindcss, @tailwindcss/postcss, postcss, daisyui, sonner, react-icons, recharts

## Run locally

npm install, then npm run dev. Create .env.local with MONGODB_URI, BETTER_AUTH_SECRET, BETTER_AUTH_URL, NEXT_PUBLIC_API_URL, JWT_SECRET and NEXT_PUBLIC_IMGBB_KEY. The API server (server repository) must run on port 5000.

