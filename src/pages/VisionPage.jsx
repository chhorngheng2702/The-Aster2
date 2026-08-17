import { useNavigate } from 'react-router-dom';

export default function VisionPage() {
  const navigate = useNavigate();
  return (
    <main className="max-w-5xl mx-auto px-6 py-12 sm:py-20 md:px-12">
      <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
        <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold block mb-4">The Aster</span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-6 leading-tight">Masterpieces of Automotive Art</h1>
        <p className="font-light text-gray-600 text-sm sm:text-base leading-relaxed">
          We don't just list cars. We curate a digital destination for automotive enthusiasts and collectors who demand absolute engineering perfection and an equally flawless acquisition experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 sm:mb-24">
        <div className="h-[35vh] sm:h-[45vh] md:h-[50vh] bg-[url('https://hips.hearstapps.com/hmg-prod/images/2012-lexus-lfa-lfa-red-rocks-52-44540-6633f0e2732ca.jpeg?crop=1xw:0.9166666666666666xh;center,top&resize=980:*')] bg-cover bg-center border border-gray-100"></div>
        <div className="space-y-4 sm:space-y-6">
          <h2 className="font-serif text-2xl text-brandBlack">New York Showroom</h2>
          <p className="font-light text-gray-600 text-sm sm:text-base leading-relaxed">
            To be the premier global gateway for automotive masterpieces, redefining the boundaries of luxury, performance, and exclusivity for those who refuse to compromise on the art of the drive.
          </p>
          <div>
            <button 
              onClick={() => navigate('/contact')}
              className="inline-block border border-brandBlack px-6 py-3 text-[11px] tracking-widest uppercase hover:bg-brandBlack hover:text-white transition-all duration-300 font-semibold cursor-pointer"
            >
              Contact Concierge Desk
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-12 sm:pt-16 text-center">
        <blockquote className="font-serif text-xl sm:text-2xl italic text-gray-700 max-w-2xl mx-auto mb-6">
          "Art you can drive. Power you can feel."
        </blockquote>
        <p className="text-[10px] sm:text-[11px] tracking-widest text-gold uppercase font-semibold">— The Aster —</p>
      </div>
    </main>
  );
}
