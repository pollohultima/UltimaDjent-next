// Sanity schema — defines the shape of a Product document in the CMS
// Think of it like a C# class but it also generates the editing UI in Sanity Studio

export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    },
    {
      name: 'price',
      title: 'Price (€)',
      type: 'number',
      validation: Rule => Rule.required().positive(),
    },
    {
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'tag',
      title: 'Tag',
      type: 'string',
      options: {
        list: [
          { title: 'New',      value: 'New'      },
          { title: 'Sold Out', value: 'Sold Out' },
        ],
      },
    },
  ],
}
