import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase/config.js';

const inquiriesCollection = collection(db, 'inquiries');

/**
 * Saves a contact-form submission to Firestore so admins can review it
 * from the dashboard, in addition to the mailto: link the customer sends.
 * Any visitor (signed in or not) is allowed to create one - see
 * firestore.rules - but only admins can read, update, or delete them.
 * If userId is set (the visitor was logged in when they submitted), the
 * customer can later see the admin's reply on their "My Inquiries" page.
 */
export function submitInquiry({ fullName, email, subject, requests, carName, userId }) {
  return addDoc(inquiriesCollection, {
    fullName,
    email,
    subject,
    requests,
    carName: carName || null,
    userId: userId || null,
    status: 'new', // 'new' | 'read' | 'responded'
    adminReply: null,
    adminRepliedAt: null,
    createdAt: serverTimestamp(),
  });
}

export function subscribeToInquiries(onChange, onError) {
  const inquiriesQuery = query(inquiriesCollection, orderBy('createdAt', 'desc'));

  return onSnapshot(
    inquiriesQuery,
    (snapshot) => {
      onChange(snapshot.docs.map((docSnap) => ({ docId: docSnap.id, ...docSnap.data() })));
    },
    (error) => {
      console.error('Failed to load inquiries:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Live inquiries submitted by one customer (only ones sent while logged
 * in are linked to their account and will show up here).
 */
export function subscribeToMyInquiries(userId, onChange, onError) {
  const myQuery = query(inquiriesCollection, where('userId', '==', userId), orderBy('createdAt', 'desc'));

  return onSnapshot(
    myQuery,
    (snapshot) => {
      onChange(snapshot.docs.map((docSnap) => ({ docId: docSnap.id, ...docSnap.data() })));
    },
    (error) => {
      console.error('Failed to load your inquiries:', error);
      if (onError) onError(error);
    }
  );
}

export function updateInquiryStatus(docId, status) {
  return updateDoc(doc(db, 'inquiries', docId), { status });
}

export function replyToInquiry(docId, replyText) {
  return updateDoc(doc(db, 'inquiries', docId), {
    adminReply: replyText,
    adminRepliedAt: serverTimestamp(),
    status: 'responded',
  });
}

export function deleteInquiry(docId) {
  return deleteDoc(doc(db, 'inquiries', docId));
}
