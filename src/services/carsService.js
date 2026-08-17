import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase/config.js';

const carsCollection = collection(db, 'cars');

/**
 * Subscribes to live updates of the fleet inventory.
 * Returns an unsubscribe function — call it on cleanup (e.g. in a
 * useEffect return) to detach the Firestore listener.
 */
export function subscribeToCars(onChange, onError) {
  const carsQuery = query(carsCollection, orderBy('name'));

  return onSnapshot(
    carsQuery,
    (snapshot) => {
      const cars = snapshot.docs.map((docSnap) => ({
        docId: docSnap.id,
        ...docSnap.data(),
      }));
      onChange(cars);
    },
    (error) => {
      console.error('Failed to load fleet inventory:', error);
      if (onError) onError(error);
    }
  );
}

export function addCar(carData) {
  return addDoc(carsCollection, carData);
}

export function updateCar(docId, carData) {
  return updateDoc(doc(db, 'cars', docId), carData);
}

export function deleteCar(docId) {
  return deleteDoc(doc(db, 'cars', docId));
}

/**
 * Copies the bundled sample fleet (src/data/cars.js) into Firestore.
 * Useful the first time the admin dashboard is opened against a fresh
 * Firebase project, so there is sample data to edit right away.
 */
export async function seedSampleFleet(sampleCars) {
  await Promise.all(sampleCars.map((car) => addCar(car)));
}
