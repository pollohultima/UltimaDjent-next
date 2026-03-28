import { NextResponse } from 'next/server';
import { stripe } from '../../../lib/stripe';

export async function POST(request) {
    try {
        const { items } = await request.json();

        if (!items || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json({ error: 'No items provided' }, { status: 400 });
        }

        const lineItems = items.map((item) => ({
            price: item.stripePriceId,
            quantity: item.quantity,
        }));

        const orderMetadata = items.reduce((acc, item, i) => {
            acc[`item_${i + 1}`] = `${item.title} — Size: ${item.selectedSize || 'N/A'} x${item.quantity}`;
            return acc;
        }, {});

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            metadata: orderMetadata,
            success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
            cancel_url:  `${process.env.NEXT_PUBLIC_BASE_URL}/#shop`,
            shipping_address_collection: {
                allowed_countries: ['IT', 'HR', 'SI', 'DE', 'FR', 'ES', 'GB'],
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        return NextResponse.json(
            { error: 'Unable to create checkout session. Please try again.' },
            { status: 500 },
        );
    }
}
