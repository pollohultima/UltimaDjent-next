import { NextResponse } from 'next/server';
import { stripe } from '../../../lib/stripe';

export async function POST(request) {
    const body = await request.text();
    const sig = request.headers.get('stripe-signature');

    if (!sig) {
        return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
    }

    let event;
    try {
        event = stripe.webhooks.constructEvent(
            body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET,
        );
    } catch (err) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    switch (event.type) {
        case 'checkout.session.completed': {
            const session = event.data.object;
            // session.metadata contains item_1, item_2, … set during checkout
            // session.customer_details has name, email, address
            // session.shipping_details has the shipping address
            // Hook into your own order system here (database, email, etc.)
            break;
        }

        case 'payment_intent.payment_failed': {
            const intent = event.data.object;
            // Handle failed payment — notify customer, log for monitoring, etc.
            break;
        }

        default:
            // Unhandled event type — safe to ignore
            break;
    }

    return NextResponse.json({ received: true });
}
