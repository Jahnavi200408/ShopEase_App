import React, { useMemo, useState } from 'react';
import { Elements, CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '');

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const shipping = subtotal > 0 ? 9.99 : 0;
  const total = subtotal + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!stripe || !elements) {
        throw new Error('Stripe has not loaded yet');
      }
      // Demo-only: Skip real payment and simulate success
      await new Promise((res) => setTimeout(res, 1200));
      clearCart();
      navigate('/', { replace: true });
      alert('Payment successful! Order placed.');
    } catch (err) {
      setError(err.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '1.5rem', borderRadius: 8, boxShadow: 'var(--box-shadow)' }}>
      <h2 style={{ marginBottom: '1rem' }}>Checkout</h2>
      {items.length === 0 ? (
        <p>Your cart is empty. <Link to="/products" style={{ color: 'var(--primary-color)' }}>Shop now</Link></p>
      ) : (
        <>
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ marginBottom: 8 }}>Order Summary</h3>
            <ul>
              {items.map((item) => (
                <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span>{item.name} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div style={{ borderTop: '1px solid #eee', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping</span>
              <strong>${shipping.toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, marginTop: 8 }}>
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Card Details</label>
            <div style={{ border: '1px solid #ddd', borderRadius: 6, padding: '12px 10px' }}>
              <CardElement options={{ hidePostalCode: true }} />
            </div>
            {!process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && (
              <p style={{ color: 'var(--accent-color)', marginTop: 8 }}>
                Add REACT_APP_STRIPE_PUBLISHABLE_KEY to .env to enable real payments. Using demo flow.
              </p>
            )}
          </div>

          {error && (
            <div style={{ color: 'white', background: 'var(--accent-color)', padding: '0.75rem 1rem', borderRadius: 6, marginBottom: '1rem' }}>
              {error}
            </div>
          )}

          <button className="btn btn-primary" type="submit" disabled={loading || !stripe} style={{ width: '100%' }}>
            {loading ? 'Processing...' : 'Pay Now'}
          </button>
        </>
      )}
    </form>
  );
}

const Checkout = () => {
  const stripeReady = useMemo(() => !!process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY, []);
  return (
    <div className="container" style={{ maxWidth: 720, padding: '2rem 0' }}>
      <h1 className="section-title">Secure Checkout</h1>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
      {!stripeReady && (
        <p style={{ marginTop: 12, color: 'var(--medium-gray)' }}>
          Tip: set REACT_APP_STRIPE_PUBLISHABLE_KEY in an .env file to use real Stripe checkout.
        </p>
      )}
    </div>
  );
};

export default Checkout;
