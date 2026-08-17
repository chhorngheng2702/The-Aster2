import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from || '/admin';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      console.error('Login error:', err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError('Incorrect email or password. Please try again.');
      } else {
        setError(`Could not sign in: ${err.message || 'unknown error'}`);
      }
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
          <h1 className="font-serif text-3xl sm:text-4xl text-brandBlack mb-2">Sign In</h1>
          <p className="text-sm text-gray-500 font-light">Access your account</p>
        </div>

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

          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-xs text-gray-500 hover:text-gold uppercase tracking-wider transition-colors"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-brandBlack text-white py-3.5 text-xs tracking-widest uppercase font-semibold hover:bg-gold transition-colors disabled:opacity-50 cursor-pointer"
          >
            {submitting ? 'Signing In…' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-8 font-light">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-gold hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
