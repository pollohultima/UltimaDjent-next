import { NextResponse } from 'next/server';
import { stripe } from '../../../lib/stripe';

export async function POST(request) {
    try {
        const { items } = await request.json();

        console.log('Items received:', JSON.stringify(items, null, 2));

        const lineItems = items.map((item) => ({
            price: item.stripePriceId,
            quantity: item.quantity,
        }));

        // Metadata goes on the session level — visible in Stripe dashboard
        // and in the webhook payload when the order completes
        const orderMetadata = items.reduce((acc, item, i) => {
            acc[`item_${i + 1}`] = `${item.title} — Size: ${item.selectedSize || 'N/A'} x${item.quantity}`;
            return acc;
        }, {});

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            metadata: orderMetadata,  // ← shows up in Stripe dashboard on each order
            success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
            cancel_url:  `${process.env.NEXT_PUBLIC_BASE_URL}/#shop`,
            shipping_address_collection: {
                allowed_countries: ['IT', 'HR', 'SI', 'DE', 'FR', 'ES', 'GB'],
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error('Stripe error:', error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}