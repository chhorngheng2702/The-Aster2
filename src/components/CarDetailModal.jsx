import { useState } from 'react';

export default function CarDetailModal({ car, onClose, onInquire }) {
  const [copied, setCopied] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!car) return null;

  const gallery = car.gallery && car.gallery.length > 0 
    ? car.gallery 
    : [{ url: car.image, title: car.name }];

  const currentPhoto = gallery[activePhotoIndex] || gallery[0];

  const handleNextPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev + 1) % gallery.length);
  };

  const handlePrevPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleCopySpecs = () => {
    const text = `${car.name} (${car.price})
Engine: ${car.specs.engine}
Power: ${car.specs.horsepower}
0-60 mph: ${car.specs.acceleration}
Top Speed: ${car.specs.topSpeed}
Transmission: ${car.specs.transmission}
Inquiries: TheAster@gmail.com`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brandBlack/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
        <div 
          className="relative w-full max-w-5xl bg-white text-brandBlack border border-gray-200 shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Header with Close Button */}
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <span className="text-gold tracking-[0.2em] uppercase text-[10px] font-semibold">Specification Dossier</span>
              <span className={`text-[10px] px-2 py-0.5 uppercase font-semibold tracking-wider ${car.isSold ? 'bg-gray-100 text-gray-500' : 'bg-gold/10 text-gold border border-gold/30'}`}>
                {car.status}
              </span>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-brandBlack text-xl font-light cursor-pointer transition-colors"
              aria-label="Close Specification Sheet"
            >
              ✕
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
            {/* Main Showcase & Multi-Photo Gallery Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Gallery Viewport (Enlarged display) */}
              <div className="lg:col-span-7 space-y-3">
                <div className="relative bg-gray-900 aspect-[16/10] sm:aspect-[16/10] overflow-hidden border border-gray-100 group select-none shadow-md">
                  <img 
                    src={currentPhoto.url} 
                    alt={currentPhoto.title || car.name} 
                    className="w-full h-full object-cover transition-all duration-300"
                  />

                  {/* Fullscreen Expand Button */}
                  <button
                    onClick={() => setIsFullscreen(true)}
                    className="absolute top-3 right-3 bg-brandBlack/75 text-white p-2 hover:bg-gold transition-colors text-xs backdrop-blur-sm cursor-pointer border border-white/10"
                    title="Open Fullscreen Gallery"
                    aria-label="Expand photo fullscreen"
                  >
                    ⛶ Expand
                  </button>

                  {/* Photo Angle Title Overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brandBlack/90 via-brandBlack/40 to-transparent p-4 text-left">
                    <span className="text-[12px] text-gray-100 tracking-wider font-medium block">
                      {currentPhoto.title}
                    </span>
                  </div>

                  {/* Previous / Next Arrow Controls */}
                  {gallery.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevPhoto}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-brandBlack/70 hover:bg-gold text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer text-base shadow-lg"
                        aria-label="Previous photo"
                      >
                        ‹
                      </button>
                      <button
                        onClick={handleNextPhoto}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-brandBlack/70 hover:bg-gold text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer text-base shadow-lg"
                        aria-label="Next photo"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails Row for Switching Photos */}
                {gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {gallery.map((photo, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`relative aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                          idx === activePhotoIndex 
                            ? 'border-gold ring-2 ring-gold shadow-sm scale-[1.02]' 
                            : 'border-gray-200 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img 
                          src={photo.url} 
                          alt={photo.title || `Thumbnail ${idx + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Details & Action Controls */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <span className="text-xs text-gold uppercase tracking-widest font-semibold block mb-1">{car.tagline}</span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-brandBlack italic mb-2">{car.name}</h2>
                  <p className="text-2xl font-light text-brandBlack">{car.price}</p>
                </div>

                <p className="text-sm font-light text-gray-600 leading-relaxed border-t border-b border-gray-100 py-4">
                  {car.description}
                </p>
                
                <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <button 
                    onClick={() => onInquire(car)}
                    className="w-full border border-brandBlack bg-brandBlack text-white px-6 py-3.5 text-[11px] tracking-widest uppercase hover:bg-transparent hover:text-brandBlack transition-all duration-300 font-semibold cursor-pointer text-center shadow-sm"
                  >
                    Commission This Spec
                  </button>
                  <button 
                    onClick={handleCopySpecs}
                    className="w-full border border-gray-300 px-4 py-3.5 text-[11px] tracking-widest uppercase hover:border-brandBlack transition-all duration-300 font-semibold cursor-pointer text-gray-700"
                  >
                    {copied ? 'Specs Copied' : 'Copy Spec Sheet'}
                  </button>
                </div>
              </div>
            </div>

            {/* Performance & Engineering Grid */}
            <div>
              <h3 className="font-serif text-2xl border-b border-gray-200 pb-2 mb-6">Technical Performance Specs</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 p-6 border border-gray-100">
                <div className="border-b sm:border-b-0 sm:border-r border-gray-200 pr-4 pb-3 sm:pb-0">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Engine / Powertrain</span>
                  <span className="font-medium text-sm text-brandBlack block">{car.specs.engine}</span>
                </div>
                <div className="border-b sm:border-b-0 md:border-r border-gray-200 pr-4 pb-3 sm:pb-0">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Horsepower</span>
                  <span className="font-medium text-sm text-brandBlack block">{car.specs.horsepower}</span>
                </div>
                <div className="border-b sm:border-b-0 sm:border-r border-gray-200 pr-4 pb-3 sm:pb-0">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">0-60 MPH Sprint</span>
                  <span className="font-medium text-sm text-gold block font-semibold">{car.specs.acceleration}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Top Speed</span>
                  <span className="font-medium text-sm text-brandBlack block">{car.specs.topSpeed}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 p-6 border-x border-b border-gray-100">
                <div className="border-b sm:border-b-0 sm:border-r border-gray-200 pr-4 pb-3 sm:pb-0">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Peak Torque</span>
                  <span className="font-medium text-sm text-brandBlack block">{car.specs.torque}</span>
                </div>
                <div className="border-b sm:border-b-0 md:border-r border-gray-200 pr-4 pb-3 sm:pb-0">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Transmission</span>
                  <span className="font-medium text-sm text-brandBlack block">{car.specs.transmission}</span>
                </div>
                <div className="border-b sm:border-b-0 sm:border-r border-gray-200 pr-4 pb-3 sm:pb-0">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Drivetrain</span>
                  <span className="font-medium text-sm text-brandBlack block">{car.specs.drivetrain}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Curb Weight</span>
                  <span className="font-medium text-sm text-brandBlack block">{car.specs.weight}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500 font-light">
              Direct Concierge Contact: <a href="mailto:TheAster@gmail.com" className="text-gold font-semibold underline">TheAster@gmail.com</a>
            </p>
            <button 
              onClick={onClose}
              className="w-full sm:w-auto border border-gray-300 px-8 py-2.5 text-xs tracking-widest uppercase hover:border-brandBlack transition-all duration-300 font-semibold cursor-pointer"
            >
              Close Spec Sheet
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8 animate-fadeIn select-none"
          onClick={() => setIsFullscreen(false)}
        >
          {/* Lightbox Header */}
          <div className="flex justify-between items-center text-white z-10" onClick={(e) => e.stopPropagation()}>
            <div>
              <h3 className="font-serif text-xl italic">{car.name}</h3>
              <p className="text-xs text-gold uppercase tracking-widest font-mono">
                {currentPhoto.title}
              </p>
            </div>
            <button 
              onClick={() => setIsFullscreen(false)}
              className="text-white text-3xl font-light hover:text-gold transition-colors p-2 cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Lightbox Main Image & Arrows */}
          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <img 
              src={currentPhoto.url} 
              alt={currentPhoto.title}
              className="max-h-[82vh] max-w-full object-contain shadow-2xl" 
            />

            {gallery.length > 1 && (
              <>
                <button
                  onClick={handlePrevPhoto}
                  className="absolute left-4 bg-white/10 hover:bg-gold text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-colors cursor-pointer"
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <button
                  onClick={handleNextPhoto}
                  className="absolute right-4 bg-white/10 hover:bg-gold text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-colors cursor-pointer"
                  aria-label="Next photo"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Lightbox Bottom Thumbnails */}
          <div className="flex justify-center gap-3 overflow-x-auto py-2 z-10" onClick={(e) => e.stopPropagation()}>
            {gallery.map((photo, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhotoIndex(idx)}
                className={`w-16 h-12 shrink-0 border overflow-hidden transition-all cursor-pointer ${
                  idx === activePhotoIndex ? 'border-gold ring-2 ring-gold scale-105' : 'border-white/20 opacity-50 hover:opacity-100'
                }`}
              >
                <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
