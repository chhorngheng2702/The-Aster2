import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomePage({ onInquireWithEmail }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [applied, setApplied] = useState(false);

  const handleApply = (e) => {
    e.preventDefault();
    if (!email) return;
    setApplied(true);
    // Optionally open pre-filled contact form with this email
    setTimeout(() => {
      onInquireWithEmail(email);
    }, 1200);
  };

  return (
    <div>
      {/* Hero Editorial Section */}
      <header className="flex flex-col lg:flex-row min-h-[calc(100vh-81px)] lg:h-[80vh] bg-brandBlack text-white overflow-hidden">
        <div className="flex flex-col justify-center flex-1 px-6 py-16 sm:px-12 md:px-20 lg:px-24 xl:px-32 order-2 lg:order-1">
          <span className="text-gold uppercase text-xs tracking-[0.2em] mb-4 sm:mb-6 block font-semibold">Track Allocations Summer 2026</span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl leading-tight mb-6 sm:mb-8">Instruments of Speed.</h1>
          <p className="font-light mb-8 sm:mb-10 text-gray-300 max-w-md text-sm sm:text-base">Limited-run, precision-engineered sports cars. Sculpted out of pure pre-preg carbon fiber.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => {
                const el = document.getElementById('registry');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-block w-full sm:w-auto text-center border border-white bg-white text-brandBlack px-8 py-4 text-xs tracking-widest uppercase hover:bg-transparent hover:text-white transition-all duration-300 font-semibold cursor-pointer"
            >
              Request Private Access
            </button>
            <button 
              onClick={() => navigate('/fleet')}
              className="inline-block w-full sm:w-auto text-center border border-white/30 text-white px-8 py-4 text-xs tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300 font-semibold cursor-pointer"
            >
              Explore Fleet
            </button>
          </div>
        </div>
        {/* High-end dark aesthetic sports car image placeholder */}
        <div className="flex-1 min-h-[35vh] sm:min-h-[45vh] lg:h-auto bg-[url('https://www.topgear.com/sites/default/files/cars-car/image/2015/02/buyers_guide_-_laf_-_front.jpg')] bg-center bg-cover grayscale-[10%] order-1 lg:order-2"></div>
      </header>

      {/* Registry Section */}
      <section id="registry" className="bg-gray-50 py-16 sm:py-24 px-6 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl mb-4">Be part of the elite.</h2>
        <p className="font-light text-gray-600 mb-8 sm:text-sm max-w-md mx-auto">Private engineering and private track build invitations will be shared selectively with verified applicants.</p>
        
        {applied ? (
          <div className="max-w-md mx-auto p-6 bg-white border border-gold/40 shadow-sm text-center">
            <p className="text-xs uppercase tracking-widest text-gold font-semibold mb-1">Application Received</p>
            <p className="text-sm font-light text-brandBlack">Redirecting to Private Commission Desk for {email}...</p>
          </div>
        ) : (
          <form className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto" onSubmit={handleApply}>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address" 
              required
              className="w-full bg-transparent border-b border-brandBlack py-3 px-2 outline-none text-sm placeholder-gray-400 focus:border-gold transition-colors"
            />
            <button 
              type="submit"
              className="w-full sm:w-auto border border-brandBlack bg-brandBlack text-white px-8 py-3.5 text-xs tracking-widest uppercase hover:bg-transparent hover:text-brandBlack transition-all duration-300 shrink-0 cursor-pointer font-semibold"
            >
              Apply
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
