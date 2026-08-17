import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      setError('Could not send a reset email for that address.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-16 sm:py-24">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <span className="text-gold uppercase text-xs tracking-[0.2em] font-semibold block mb-3">
            The Aster
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-brandBlack mb-2">Reset Password</h1>
          <p className="text-sm text-gray-500 font-light">
            We&apos;ll email you a link to reset your password.
          </p>
        </div>

        {sent ? (
          <div className="text-center">
            <div className="mb-8 text-sm text-brandBlack bg-gray-50 border border-gold/30 px-4 py-4">
              If an account exists for <span className="font-semibold">{email}</span>, a password
              reset email is on its way.
            </div>
            <Link
              to="/login"
              className="inline-block border border-brandBlack px-6 py-3 text-[11px] tracking-widest uppercase font-semibold hover:bg-brandBlack hover:text-white transition-all duration-300"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            {error && (
              <div className="mb-6 text-sm text-red-700 bg-red-50 border border-red-100 px-4 py-3">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gold transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-brandBlack text-white py-3.5 text-xs tracking-widest uppercase font-semibold hover:bg-gold transition-colors disabled:opacity-50 cursor-pointer"
              >
                {submitting ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-8 font-light">
              Remembered it?{' '}
              <Link to="/login" className="text-gold hover:underline">
                Sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
