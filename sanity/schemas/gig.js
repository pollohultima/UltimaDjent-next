export default {
  name: 'gig',
  title: 'Gig',
  type: 'document',
  fields: [
    {
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: Rule => Rule.required(),
    },
    {
      name: 'venue',
      title: 'Venue',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'city',
      title: 'City',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'country',
      title: 'Country',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'supportBands',
      title: 'Support Bands',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'isPast',
      title: 'Is Past Show?',
      type: 'boolean',
      initialValue: false,
    },
  ],
  // Sort by date descending in the Sanity Studio list view
  orderings: [
    { title: 'Date, New → Old', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
}
