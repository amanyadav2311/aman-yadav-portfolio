import profile from './profile.json'

export const site = {
  name: profile.name,
  indexable: process.env.VERCEL_ENV === 'production',
  origin: 'https://amanyadav.co.in',
} as const
