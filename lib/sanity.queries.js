import { sanityClient } from './sanity.client'

export async function getProducts() {
    try {
        return await sanityClient.fetch(`
            *[_type == "product"] {
              _id,
              title,
              description,
              price,
              tag,
              image,
              images,
              sizes,
              stripeProductId,
              stripePriceId
            }
        `);
    } catch (err) {
        console.error('Failed to fetch products from Sanity:', err.message);
        return [];
    }
}

export async function getGigs() {
    try {
        return await sanityClient.fetch(`
            *[_type == "gig"] | order(date asc) {
              _id,
              date,
              venue,
              city,
              country,
              supportBands,
              isPast
            }
        `);
    } catch (err) {
        console.error('Failed to fetch gigs from Sanity:', err.message);
        return [];
    }
}
