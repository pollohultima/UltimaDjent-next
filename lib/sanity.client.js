import { createClient } from '@sanity/client'
import imageUrlBuilder  from '@sanity/image-url'

// This is equivalent to injecting HttpClient in Blazor
// but configured for Sanity's API instead of a local JSON file
export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true, // fast cached reads for public data
})

// Helper to build image URLs from Sanity asset references
const builder = imageUrlBuilder(sanityClient)
export const urlFor = (source) => builder.image(source)
