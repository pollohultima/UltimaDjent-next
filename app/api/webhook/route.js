import { NextResponse } from 'next/server';

export async function POST(request) {
    // Webhook handler — wire up after deploy
    return NextResponse.json({ received: true });
}