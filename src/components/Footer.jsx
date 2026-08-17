import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-brandBlack text-white border-t border-gray-800 py-12 px-6 md:px-12 lg:px-20 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left space-y-2">
          <p className="font-serif text-xl tracking-widest uppercase text-white">The Aster</p>
          <p className="text-gray-400 text-[11px] font-light">High-Performance Automotive Atelier & Limited Allocations</p>
        </div>

        <div className="flex space-x-8 uppercase text-[10px] tracking-wider text-gray-400 font-semibold">
          <Link to="/fleet" onClick={scrollTop} className="hover:text-gold transition-colors cursor-pointer">The Fleet</Link>
          <Link to="/vision" onClick={scrollTop} className="hover:text-gold transition-colors cursor-pointer">The Vision</Link>
          <Link to="/contact" onClick={scrollTop} className="hover:text-gold transition-colors cursor-pointer">Contact</Link>
        </div>

        <div className="text-center md:text-right text-[11px] text-gray-500 font-light">
          © {new Date().getFullYear()} The Aster. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
