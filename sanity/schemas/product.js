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
            title: 'Main Image',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'images',
            title: 'Additional Images',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
        },
        {
            name: 'sizes',
            title: 'Available Sizes',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                list: [
                    { title: 'S',  value: 'S'  },
                    { title: 'M',  value: 'M'  },
                    { title: 'L',  value: 'L'  },
                    { title: 'XL', value: 'XL' },
                ],
            },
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
        {
            name: 'stripePriceId',
            title: 'Stripe Price ID',
            type: 'string',
            description: 'From Stripe dashboard — price_xxx',
        },
    ],
}