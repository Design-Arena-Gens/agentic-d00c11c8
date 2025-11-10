const Stripe = require('stripe');

let stripeClient = null;

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    return null;
  }
  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2024-04-10'
    });
  }
  return stripeClient;
}

async function createCheckoutSession(req, res) {
  try {
    const { items, successUrl, cancelUrl, customerEmail } = req.body;

    if (!items?.length) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const stripe = getStripe();

    if (!stripe) {
      return res.json({
        mode: 'mock',
        url: successUrl || 'https://example.com/success',
        message:
          'Stripe is not configured. Provide STRIPE_SECRET_KEY to enable live checkout.'
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: customerEmail,
      line_items: items.map((item) => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
            images: item.images || []
          },
          unit_amount: Math.round(item.price * 100)
        },
        quantity: item.quantity
      })),
      success_url:
        successUrl ||
        `${process.env.CLIENT_URL || 'http://localhost:5173'}/checkout/success`,
      cancel_url:
        cancelUrl ||
        `${process.env.CLIENT_URL || 'http://localhost:5173'}/checkout`
    });

    return res.json({ id: session.id, url: session.url });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = { createCheckoutSession };
