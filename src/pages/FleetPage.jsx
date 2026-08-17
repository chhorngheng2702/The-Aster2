import { useEffect, useState } from 'react';
import { CARS_DATA } from '../data/cars.js';
import { subscribeToCars } from '../services/carsService.js';

export default function FleetPage({ onSelectCar }) {
  const [cars, setCars] = useState(CARS_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToCars(
      (data) => {
        // Fall back to the bundled sample fleet until an admin adds real
        // inventory in Firestore, so the site never renders empty.
        setCars(data.length > 0 ? data : CARS_DATA);
        setLoading(false);
      },
      () => {
        setCars(CARS_DATA);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  return (
    <div>
      <header className="text-center py-12 sm:py-16 bg-gray-50 border-b border-gray-100 px-6">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-3">The Limited Automotive Fleet</h1>
        <p className="text-[10px] sm:text-xs tracking-widest text-gold uppercase font-semibold">
          Where Precision Meets Performance
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 sm:py-16 md:px-12 lg:px-20">
        {loading ? (
          <p className="text-center text-sm text-gray-500">Loading fleet…</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 sm:gap-y-16">
            {cars.map((car) => (
              <div
                key={car.docId || car.id}
                onClick={() => onSelectCar(car)}
                className="group text-center cursor-pointer"
              >
                <div className="relative bg-gray-50 aspect-[4/5] mb-5 overflow-hidden border border-gray-100">
                  <img
                    src={car.image}
                    alt={car.alt || car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brandBlack/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/95 text-brandBlack text-[10px] tracking-widest uppercase font-semibold px-4 py-2 shadow-sm">
                      View Specifications
                    </span>
                  </div>
                </div>

                <h2 className="italic text-lg sm:text-xl mb-1 text-brandBlack group-hover:text-gold transition-colors font-serif">
                  {car.name}
                </h2>
                <p className="text-sm text-gray-500 mb-4 font-light">{car.price}</p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCar(car);
                  }}
                  className="w-full sm:w-auto border border-brandBlack px-6 py-3 text-[11px] tracking-widest uppercase hover:bg-brandBlack hover:text-white transition-all duration-300 cursor-pointer font-semibold"
                >
                  {car.status}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
