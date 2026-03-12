import { sanityClient } from './sanity.client'

// GROQ is Sanity's query language — think of it like LINQ for your CMS
// *[_type == "product"] means "all documents of type product"

export async function getProducts() {
    return sanityClient.fetch(`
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
}

export async function getGigs() {
  return sanityClient.fetch(`
    *[_type == "gig"] | order(date asc) {
      _id,
      date,
      venue,
      city,
      country,
      supportBands,
      isPast
    }
  `)
}
