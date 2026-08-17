import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Pencil, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { addCar, deleteCar, seedSampleFleet, subscribeToCars, updateCar } from '../services/carsService.js';
import { deleteInquiry, replyToInquiry, subscribeToInquiries, updateInquiryStatus } from '../services/inquiriesService.js';
import { CARS_DATA } from '../data/cars.js';
import AdminCarFormModal from '../components/AdminCarFormModal.jsx';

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

function FleetTab({ cars, loading, onEdit, onAdd, onDelete, onSeed, seeding, deletingId }) {
  if (loading) return <p className="text-sm text-gray-500">Loading inventory…</p>;

  if (cars.length === 0) {
    return (
      <div className="text-center border border-dashed border-gray-300 py-16 px-6">
        <p className="text-gray-600 mb-6">
          No vehicles yet. Add one manually, or load the bundled sample fleet to get started.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            onClick={onAdd}
            className="border border-brandBlack px-6 py-3 text-[11px] tracking-widest uppercase font-semibold hover:bg-brandBlack hover:text-white transition-all cursor-pointer"
          >
            Add Vehicle
          </button>
          <button
            type="button"
            onClick={onSeed}
            disabled={seeding}
            className="border border-gold text-gold px-6 py-3 text-[11px] tracking-widest uppercase font-semibold hover:bg-gold hover:text-white transition-all cursor-pointer disabled:opacity-50"
          >
            {seeding ? 'Loading Sample Fleet…' : 'Load Sample Fleet'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-gray-200">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
          <tr>
            <th className="px-5 py-3 font-semibold">Vehicle</th>
            <th className="px-5 py-3 font-semibold">Price</th>
            <th className="px-5 py-3 font-semibold">Status</th>
            <th className="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {cars.map((car) => (
            <tr key={car.docId} className="hover:bg-gray-50/60">
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <img
                    src={car.image}
                    alt={car.alt || car.name}
                    className="w-14 h-10 object-cover border border-gray-100"
                  />
                  <span className="font-medium text-brandBlack">{car.name}</span>
                </div>
              </td>
              <td className="px-5 py-4 text-gray-600">{car.price}</td>
              <td className="px-5 py-4">
                <span
                  className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 border ${
                    car.status === 'Sold' ? 'border-gray-300 text-gray-500' : 'border-gold text-gold'
                  }`}
                >
                  {car.status}
                </span>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => onEdit(car)}
                    className="text-gray-500 hover:text-gold transition-colors cursor-pointer"
                    aria-label={`Edit ${car.name}`}
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(car.docId)}
                    disabled={deletingId === car.docId}
                    className="text-gray-500 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-40"
                    aria-label={`Delete ${car.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InquiriesTab({ inquiries, loading, error, onToggleRead, onDelete, onReply, deletingId }) {
  const [expandedId, setExpandedId] = useState('');
  const [replyDrafts, setReplyDrafts] = useState({});
  const [sendingReplyId, setSendingReplyId] = useState('');

  const getDraft = (inquiry) =>
    replyDrafts[inquiry.docId] !== undefined ? replyDrafts[inquiry.docId] : inquiry.adminReply || '';

  const handleSendReply = async (inquiry) => {
    const text = getDraft(inquiry).trim();
    if (!text) return;
    setSendingReplyId(inquiry.docId);
    try {
      await onReply(inquiry.docId, text);
    } finally {
      setSendingReplyId('');
    }
  };

  if (loading) return <p className="text-sm text-gray-500">Loading inquiries…</p>;

  if (error) {
    return (
      <div className="text-sm text-red-700 bg-red-50 border border-red-100 px-4 py-3">{error}</div>
    );
  }

  if (inquiries.length === 0) {
    return (
      <div className="text-center border border-dashed border-gray-300 py-16 px-6">
        <Mail className="mx-auto mb-4 text-gray-300" size={32} />
        <p className="text-gray-600">
          No customer inquiries yet. Submissions from the Contact page will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {inquiries.map((inquiry) => {
        const isExpanded = expandedId === inquiry.docId;
        const isUnread = inquiry.status === 'new';

        return (
          <div
            key={inquiry.docId}
            className={`border ${isUnread ? 'border-gold/40 bg-gold/[0.03]' : 'border-gray-200'}`}
          >
            <button
              type="button"
              onClick={() => setExpandedId(isExpanded ? '' : inquiry.docId)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                {isUnread && <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-label="Unread" />}
                <div className="min-w-0">
                  <p className="font-medium text-brandBlack truncate">{inquiry.fullName}</p>
                  <p className="text-xs text-gray-500 truncate">{inquiry.email}</p>
                </div>
              </div>
              <div className="hidden sm:block text-sm text-gray-600 truncate flex-1">{inquiry.subject}</div>
              <div className="text-xs text-gray-400 whitespace-nowrap">{formatDate(inquiry.createdAt)}</div>
            </button>

            {isExpanded && (
              <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">
                {inquiry.carName && (
                  <p className="text-xs text-gray-500">
                    Vehicle of interest: <span className="text-brandBlack font-medium">{inquiry.carName}</span>
                  </p>
                )}
                <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{inquiry.requests}</p>

                {inquiry.adminReply && (
                  <div className="bg-gray-50 border-l-2 border-gold p-4">
                    <p className="text-[10px] uppercase tracking-wider text-gold font-semibold mb-2">
                      Your reply{inquiry.adminRepliedAt ? ` · ${formatDate(inquiry.adminRepliedAt)}` : ''}
                    </p>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{inquiry.adminReply}</p>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-gray-500 mb-2">
                    {inquiry.adminReply ? 'Update Reply' : 'Write a Reply'}
                    {inquiry.userId && (
                      <span className="normal-case text-gray-400 font-normal"> — visible to them in My Inquiries</span>
                    )}
                    {!inquiry.userId && (
                      <span className="normal-case text-gray-400 font-normal"> — no account, use email instead</span>
                    )}
                  </label>
                  <textarea
                    rows={3}
                    value={getDraft(inquiry)}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [inquiry.docId]: e.target.value }))
                    }
                    placeholder="Type your reply…"
                    className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gold resize-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleSendReply(inquiry)}
                    disabled={sendingReplyId === inquiry.docId || !getDraft(inquiry).trim()}
                    className="mt-2 bg-brandBlack text-white px-4 py-2 text-[11px] tracking-widest uppercase font-semibold hover:bg-gold transition-colors disabled:opacity-40 cursor-pointer"
                  >
                    {sendingReplyId === inquiry.docId ? 'Saving…' : 'Save Reply'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gray-100">
                  <a
                    href={`mailto:${inquiry.email}?subject=${encodeURIComponent(`Re: ${inquiry.subject}`)}`}
                    className="border border-brandBlack px-4 py-2 text-[11px] tracking-widest uppercase font-semibold hover:bg-brandBlack hover:text-white transition-all cursor-pointer"
                  >
                    Reply by Email
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggleRead(inquiry.docId, inquiry.status)}
                    className="border border-gray-300 px-4 py-2 text-[11px] tracking-widest uppercase font-semibold hover:border-brandBlack transition-colors cursor-pointer"
                  >
                    {isUnread ? 'Mark as Read' : 'Mark as New'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(inquiry.docId)}
                    disabled={deletingId === inquiry.docId}
                    className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-40 ml-auto"
                    aria-label="Delete inquiry"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function AdminDashboardPage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('fleet'); // 'fleet' | 'inquiries'

  // Fleet state
  const [cars, setCars] = useState([]);
  const [carsLoading, setCarsLoading] = useState(true);
  const [carsError, setCarsError] = useState('');
  const [modalCar, setModalCar] = useState(undefined); // undefined = closed, null = add, object = edit
  const [seeding, setSeeding] = useState(false);
  const [deletingCarId, setDeletingCarId] = useState('');

  // Inquiries state
  const [inquiries, setInquiries] = useState([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(true);
  const [inquiriesError, setInquiriesError] = useState('');
  const [deletingInquiryId, setDeletingInquiryId] = useState('');

  const unreadCount = inquiries.filter((i) => i.status === 'new').length;

  useEffect(() => {
    const unsubscribe = subscribeToCars(
      (data) => {
        setCars(data);
        setCarsLoading(false);
      },
      () => {
        setCarsError(
          'Could not load the fleet from Firestore. Confirm your Firebase project is configured and Firestore is enabled.'
        );
        setCarsLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToInquiries(
      (data) => {
        setInquiries(data);
        setInquiriesLoading(false);
      },
      () => {
        setInquiriesError(
          'Could not load inquiries from Firestore. Confirm your Firestore rules allow admin reads on the "inquiries" collection.'
        );
        setInquiriesLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleSaveCar = async (payload) => {
    if (modalCar && modalCar.docId) {
      await updateCar(modalCar.docId, payload);
    } else {
      await addCar(payload);
    }
    setModalCar(undefined);
  };

  const handleDeleteCar = async (docId) => {
    if (!window.confirm('Remove this vehicle from the fleet? This cannot be undone.')) return;
    setDeletingCarId(docId);
    try {
      await deleteCar(docId);
    } finally {
      setDeletingCarId('');
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedSampleFleet(CARS_DATA.map(({ id, ...rest }) => rest));
    } finally {
      setSeeding(false);
    }
  };

  const handleToggleInquiryRead = async (docId, currentStatus) => {
    await updateInquiryStatus(docId, currentStatus === 'new' ? 'read' : 'new');
  };

  const handleReplyToInquiry = async (docId, replyText) => {
    await replyToInquiry(docId, replyText);
  };

  const handleDeleteInquiry = async (docId) => {
    if (!window.confirm('Delete this inquiry? This cannot be undone.')) return;
    setDeletingInquiryId(docId);
    try {
      await deleteInquiry(docId);
    } finally {
      setDeletingInquiryId('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 sm:py-14 md:px-12 lg:px-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-gold uppercase text-xs tracking-[0.2em] font-semibold block mb-2">
            Admin Dashboard
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-brandBlack">
            {activeTab === 'fleet' ? 'Fleet Inventory' : 'Customer Inquiries'}
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-light">Signed in as {currentUser?.email}</p>
        </div>
        <div className="flex gap-3">
          {activeTab === 'fleet' && (
            <button
              type="button"
              onClick={() => setModalCar(null)}
              className="flex items-center gap-2 bg-brandBlack text-white px-5 py-3 text-xs tracking-widest uppercase font-semibold hover:bg-gold transition-colors cursor-pointer"
            >
              <Plus size={16} /> Add Vehicle
            </button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="border border-gray-300 px-5 py-3 text-xs tracking-widest uppercase font-semibold hover:border-brandBlack transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200 mb-8 text-xs tracking-widest uppercase font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab('fleet')}
          className={`pb-3 -mb-px border-b-2 transition-colors cursor-pointer ${
            activeTab === 'fleet' ? 'border-gold text-brandBlack' : 'border-transparent text-gray-400 hover:text-brandBlack'
          }`}
        >
          Fleet Inventory
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`pb-3 -mb-px border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'inquiries' ? 'border-gold text-brandBlack' : 'border-transparent text-gray-400 hover:text-brandBlack'
          }`}
        >
          Customer Inquiries
          {unreadCount > 0 && (
            <span className="bg-gold text-white text-[10px] leading-none rounded-full px-1.5 py-1">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {carsError && activeTab === 'fleet' && (
        <div className="mb-8 text-sm text-red-700 bg-red-50 border border-red-100 px-4 py-3">{carsError}</div>
      )}

      {activeTab === 'fleet' ? (
        <FleetTab
          cars={cars}
          loading={carsLoading}
          onEdit={setModalCar}
          onAdd={() => setModalCar(null)}
          onDelete={handleDeleteCar}
          onSeed={handleSeed}
          seeding={seeding}
          deletingId={deletingCarId}
        />
      ) : (
        <InquiriesTab
          inquiries={inquiries}
          loading={inquiriesLoading}
          error={inquiriesError}
          onToggleRead={handleToggleInquiryRead}
          onDelete={handleDeleteInquiry}
          onReply={handleReplyToInquiry}
          deletingId={deletingInquiryId}
        />
      )}

      {modalCar !== undefined && (
        <AdminCarFormModal car={modalCar} onSave={handleSaveCar} onClose={() => setModalCar(undefined)} />
      )}
    </div>
  );
}
