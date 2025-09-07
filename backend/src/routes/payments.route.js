// routes/payments.route.js
import express from 'express';
import Stripe from 'stripe';
import Booking from '../models/booking.model.js';

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create Stripe Checkout Session
router.post('/create-session/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: 'inr',
          product_data: {
            name: `${booking.packageName} - ${booking.numberOfTickets} Ticket(s)`,
            description: `Museum: ${booking.museumName || 'Unknown'}`
          },
          unit_amount: Math.round(booking.totalPrice * 100) // INR → paise
        },
        quantity: 1
      }],
      success_url: `${process.env.FRONTEND_URL}/success?bookingId=${booking.bookingId}`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel?bookingId=${booking.bookingId}`,
      metadata: { bookingId: booking.bookingId }
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: error.message });
  }
});

// Stripe Webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const sig = req.headers['stripe-signature'];
    const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const bookingId = session.metadata.bookingId;

      await Booking.findOneAndUpdate({ bookingId }, { status: 'confirmed' });
      console.log(`✅ Booking ${bookingId} confirmed after Stripe payment`);
    }

    res.json({ received: true });
  } catch (err) {
    console.error('Webhook error:', err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
});

export default router;