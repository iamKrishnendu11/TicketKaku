// Test script for payment gateway
import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

async function testStripeConnection() {
  try {
    console.log('🔍 Testing Stripe connection...');
    
    // Test 1: Check if Stripe key is configured
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY not found in environment variables');
    }
    
    // Test 2: Check if the key format is correct
    if (!process.env.STRIPE_SECRET_KEY.startsWith('sk_')) {
      throw new Error('STRIPE_SECRET_KEY format is incorrect. It should start with "sk_"');
    }
    
    console.log('✅ Stripe secret key is configured and format is correct');
    
    // Test 2: Test Stripe API connection
    const account = await stripe.accounts.retrieve();
    console.log('✅ Stripe API connection successful');
    console.log(`📧 Account email: ${account.email}`);
    console.log(`🌍 Country: ${account.country}`);
    console.log(`💰 Currency: ${account.default_currency}`);
    
    // Test 3: Create a test payment intent
    console.log('\n🧪 Testing payment intent creation...');
    const paymentIntent = await stripe.paymentIntents.create({
      amount: 2000, // ₹20.00
      currency: 'inr',
      metadata: {
        test: 'true'
      }
    });
    
    console.log('✅ Test payment intent created successfully');
    console.log(`🆔 Payment Intent ID: ${paymentIntent.id}`);
    console.log(`💰 Amount: ₹${paymentIntent.amount / 100}`);
    console.log(`📊 Status: ${paymentIntent.status}`);
    
    // Test 4: Create a test checkout session
    console.log('\n🛒 Testing checkout session creation...');
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'inr',
          product_data: {
            name: 'Test Museum Ticket',
            description: 'Test payment for museum booking system'
          },
          unit_amount: 2000 // ₹20.00
        },
        quantity: 1
      }],
      mode: 'payment',
      success_url: 'http://localhost:3000/success?test=true',
      cancel_url: 'http://localhost:3000/cancel?test=true'
    });
    
    console.log('✅ Test checkout session created successfully');
    console.log(`🔗 Session URL: ${session.url}`);
    console.log(`🆔 Session ID: ${session.id}`);
    
    console.log('\n🎉 All Stripe tests passed! Your payment gateway is working correctly.');
    
  } catch (error) {
    console.error('❌ Stripe test failed:', error.message);
    
    if (error.type === 'StripeAuthenticationError') {
      console.error('🔑 Authentication Error: Check your STRIPE_SECRET_KEY');
    } else if (error.type === 'StripeInvalidRequestError') {
      console.error('📝 Invalid Request: Check your request parameters');
    } else if (error.type === 'StripeAPIError') {
      console.error('🌐 API Error: Check your internet connection and Stripe service status');
    }
    
    process.exit(1);
  }
}

// Run the test
testStripeConnection();
