import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { submitInquiry } from '../services/inquiriesService.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ContactPage() {
  const location = useLocation();
  const { currentUser } = useAuth();
  const prefilledCar = location.state?.car || null;
  const prefilledEmail = location.state?.email || '';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(prefilledEmail || '');
  const [subject, setSubject] = useState(prefilledCar ? `Commission Inquiry: ${prefilledCar.name}` : 'General Private Concierge Request');
  const [requests, setRequests] = useState(prefilledCar ? `I am interested in commissioning or viewing the ${prefilledCar.name} (${prefilledCar.price}). Please provide available allocation details.` : '');
  
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledCar) {
      setSubject(`Commission Inquiry: ${prefilledCar.name}`);
      if (!requests) {
        setRequests(`I am interested in commissioning or viewing the ${prefilledCar.name} (${prefilledCar.price}). Please provide available allocation details.`);
      }
    }
  }, [prefilledCar]);

  useEffect(() => {
    if (prefilledEmail && !email) {
      setEmail(prefilledEmail);
    }
  }, [prefilledEmail]);

  const generateMailtoUrl = () => {
    const recipient = 'TheAster@gmail.com';
    const emailSubject = encodeURIComponent(subject || 'Commission Inquiry - The Aster');
    const emailBody = encodeURIComponent(
      `Name: ${fullName}\nSender Email: ${email}\n\nRequests & Specification Notes:\n${requests}\n\n---\nSent via The Aster Online Registry`
    );
    return `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !requests) return;

    // Save to Firestore so it shows up in the admin dashboard. This is
    // fire-and-forget: if it fails (e.g. offline), the customer's email
    // still goes out via mailto below, so nothing is lost from their side.
    submitInquiry({
      fullName,
      email,
      subject,
      requests,
      carName: prefilledCar?.name || null,
      userId: currentUser?.uid || null,
    }).catch((err) => console.error('Could not save inquiry to Firestore:', err));

    // Trigger the mailto email client
    const mailtoUrl = generateMailtoUrl();
    window.location.href = mailtoUrl;

    // Show confirmation UI
    setSubmitted(true);
  };

  const handleCopyDirectEmail = () => {
    navigator.clipboard.writeText('TheAster@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 sm:py-20 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
      {/* Info Column */}
      <div className="flex flex-col justify-center">
        <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold block mb-4">Private Concierge Desk</span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-6">Commission Registry</h1>
        <p className="font-light text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base leading-relaxed max-w-sm">
          Acquiring a masterpiece requires precision. Whether you are looking to commission a new build, acquire a rare collectible, or schedule a private viewing, our specialists are at your service.
        </p>

        <div className="space-y-6 text-sm font-light text-gray-600">
          <div>
            <strong className="font-semibold text-brandBlack uppercase tracking-wider text-xs block mb-1">Direct Email</strong>
            <div className="flex items-center space-x-3">
              <a href="mailto:TheAster@gmail.com" className="text-brandBlack hover:text-gold transition-colors underline font-normal">
                TheAster@gmail.com
              </a>
              <button 
                type="button"
                onClick={handleCopyDirectEmail}
                className="text-[10px] uppercase tracking-wider px-2 py-0.5 border border-gray-200 text-gray-500 hover:border-brandBlack hover:text-brandBlack transition-colors cursor-pointer"
              >
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <div>
            <strong className="font-semibold text-brandBlack uppercase tracking-wider text-xs block mb-1">Address</strong>
            <span className="text-gray-600">New York City, USA</span>
          </div>
        </div>
      </div>

      {/* Luxury Forms Block */}
      <div className="bg-gray-50 p-6 sm:p-8 md:p-12 border border-gray-100">
        {submitted ? (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="border-b border-gold/30 pb-4">
              <span className="text-gold tracking-[0.2em] uppercase text-[10px] font-semibold block mb-1">Dossier Transmitted</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-brandBlack">Inquiry Sent</h3>
            </div>
            
            <p className="text-sm font-light text-gray-600 leading-relaxed">
              Your inquiry has been formatted and directed to <strong className="text-brandBlack">TheAster@gmail.com</strong>. Your mail client should have opened with the pre-filled dispatch.
            </p>

            {currentUser ? (
              <p className="text-xs text-gray-500 font-light">
                You&apos;re signed in, so you can also track our reply anytime from{' '}
                <Link to="/my-inquiries" className="text-gold hover:underline">
                  My Inquiries
                </Link>
                .
              </p>
            ) : (
              <p className="text-xs text-gray-500 font-light">
                <Link to="/register" className="text-gold hover:underline">
                  Create an account
                </Link>{' '}
                (or{' '}
                <Link to="/login" className="text-gold hover:underline">
                  sign in
                </Link>
                ) to track our reply from your dashboard instead of waiting on email.
              </p>
            )}

            <div className="bg-white p-4 border border-gray-200 text-xs space-y-2 font-mono">
              <p><span className="text-gray-400">To:</span> TheAster@gmail.com</p>
              <p><span className="text-gray-400">From:</span> {fullName} ({email})</p>
              <p><span className="text-gray-400">Subject:</span> {subject}</p>
            </div>

            <div className="pt-4 space-y-3">
              <a 
                href={generateMailtoUrl()} 
                className="block w-full border border-brandBlack bg-brandBlack text-white py-4 text-xs tracking-widest uppercase hover:bg-transparent hover:text-brandBlack transition-all duration-300 font-semibold text-center"
              >
                Open Mail App Again
              </a>
              <button 
                type="button"
                onClick={() => setSubmitted(false)}
                className="w-full border border-gray-300 py-3 text-xs tracking-widest uppercase hover:border-brandBlack text-gray-700 transition-colors font-semibold cursor-pointer"
              >
                Submit New Inquiry
              </button>
            </div>
          </div>
        ) : (
          <form className="space-y-6 sm:space-y-8" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[11px] tracking-wider uppercase font-semibold mb-2 text-brandBlack">Full Name</label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Lord / Lady / Mr. / Ms."
                className="w-full bg-transparent border-b border-gray-300 py-2 outline-none text-sm focus:border-brandBlack transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-[11px] tracking-wider uppercase font-semibold mb-2 text-brandBlack">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your.email@domain.com"
                className="w-full bg-transparent border-b border-gray-300 py-2 outline-none text-sm focus:border-brandBlack transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] tracking-wider uppercase font-semibold mb-2 text-brandBlack">Subject / Vehicle</label>
              <input 
                type="text" 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="w-full bg-transparent border-b border-gray-300 py-2 outline-none text-sm focus:border-brandBlack transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] tracking-wider uppercase font-semibold mb-2 text-brandBlack">Requests</label>
              <textarea 
                rows="4" 
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                required
                placeholder="Detail your desired specification, delivery timeline, or viewing request..."
                className="w-full bg-transparent border-b border-gray-300 py-2 outline-none text-sm focus:border-brandBlack transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full border border-brandBlack bg-brandBlack text-white py-4 text-xs tracking-widest uppercase hover:bg-transparent hover:text-brandBlack transition-all duration-300 font-semibold cursor-pointer"
            >
              Submit & Send Email
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
