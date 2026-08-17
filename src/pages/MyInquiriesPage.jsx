import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { subscribeToMyInquiries } from '../services/inquiriesService.js';

function formatDate(timestamp) {
  if (!timestamp?.toDate) return '';
  return timestamp.toDate().toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function MyInquiriesPage() {
  const { currentUser } = useAuth();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = subscribeToMyInquiries(
      currentUser.uid,
      (data) => {
        setInquiries(data);
        setLoading(false);
      },
      () => {
        setError('Could not load your inquiries right now. Please try again shortly.');
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [currentUser]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 sm:py-20 md:px-12">
      <div className="mb-10">
        <span className="text-gold uppercase text-xs tracking-[0.2em] font-semibold block mb-3">
          Private Concierge Desk
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-brandBlack mb-2">My Inquiries</h1>
        <p className="text-sm text-gray-500 font-light">
          Messages you&apos;ve sent through the Contact page, and our replies.
        </p>
      </div>

      {error && (
        <div className="mb-6 text-sm text-red-700 bg-red-50 border border-red-100 px-4 py-3">{error}</div>
      )}

      {loading ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : inquiries.length === 0 ? (
        <div className="text-center border border-dashed border-gray-300 py-16 px-6">
          <MessageCircle className="mx-auto mb-4 text-gray-300" size={32} />
          <p className="text-gray-600">
            No inquiries yet. Anything you send from the Contact page while signed in will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {inquiries.map((inquiry) => (
            <div key={inquiry.docId} className="border border-gray-200 p-6">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-serif text-lg text-brandBlack">{inquiry.subject}</h2>
                  {inquiry.carName && (
                    <p className="text-xs text-gray-500 mt-0.5">Regarding: {inquiry.carName}</p>
                  )}
                </div>
                <span
                  className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 border shrink-0 ${
                    inquiry.status === 'responded'
                      ? 'border-gold text-gold'
                      : 'border-gray-300 text-gray-500'
                  }`}
                >
                  {inquiry.status === 'responded' ? 'Replied' : 'Awaiting Reply'}
                </span>
              </div>

              <p className="text-xs text-gray-400 mb-4">Sent {formatDate(inquiry.createdAt)}</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{inquiry.requests}</p>

              {inquiry.adminReply && (
                <div className="mt-5 bg-gray-50 border-l-2 border-gold p-4">
                  <p className="text-[10px] uppercase tracking-wider text-gold font-semibold mb-2">
                    The Aster Concierge{inquiry.adminRepliedAt ? ` · ${formatDate(inquiry.adminRepliedAt)}` : ''}
                  </p>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{inquiry.adminReply}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
