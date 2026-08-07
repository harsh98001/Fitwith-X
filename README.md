# Fitwith X

Fitwith X is a mobile-first fitness tracking web app built for daily workout progress, body measurements, nutrition targets, and secure email-based authentication.

Live app: https://fitwith-x.vercel.app

## Features

- Email login and sign-up with Supabase Auth
- Personalized onboarding for name, age, goal, email, and phone
- Daily progress tracking for weight, waist, chest, hips, steps, heartbeat, calories, protein, water, sleep, and notes
- Live workout session timer with calorie estimate
- Daily readiness score based on key health inputs
- Progress history stored per device
- Workout schedule and nutrition plan
- Mobile-first interface optimized for iPhone-style usage
- Production deployment on Vercel

## Tech Stack

- React
- Vite
- Supabase Auth
- Vercel
- Lucide React icons

## Environment Variables

Create a `.env` file locally using:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

The deployed Vercel project also needs these variables in Production.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deployment

```bash
npm run deploy
```

## Notes

Fitwith X uses Supabase for authentication. Daily tracking data is currently stored in the browser with `localStorage`, so each logged-in user gets a secure session while their daily records remain local to the device/browser.
