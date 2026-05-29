import { useState, useEffect } from 'react';
import { Menu, X, Search, Phone, Mail, User, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Academics', href: '#programs' },
    { name: 'Notices', href: '#notices' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Main Navbar */}
      <header className={`sticky top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-blue-950 shadow-lg py-2' : 'bg-blue-950 py-4 border-b-4 border-amber-500 shrink-0'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center text-white">
          {/* Logo Section */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <img 
              src="/logo.jpg" 
              alt="GCZ Logo" 
              className="w-12 h-12 md:w-14 md:h-14 object-contain rounded-full bg-white border-2 border-amber-500 shrink-0"
              onError={(e) => {
                // Fallback text logo if image upload is missing
                e.currentTarget.onerror = null;
                e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><circle cx='50' cy='50' r='50' fill='%23ffffff'/><text x='50' y='55' font-family='Arial' font-weight='bold' font-size='30' fill='%231e3a8a' text-anchor='middle' dominant-baseline='middle'>GCZ</text></svg>";
              }}
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white uppercase tracking-tight leading-tight">
                GOVERNMENT COLLEGE ZIRA
              </h1>
              <p className="text-[10px] md:text-xs text-amber-500 font-medium tracking-widest uppercase hidden md:block">ਗਿਆਨ, ਅਨੁਸ਼ਾਸਨ ਅਤੇ ਤਰੱਕੀ | Knowledge, Discipline & Progress</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-white hover:text-amber-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="px-4 py-2 bg-amber-500 text-blue-950 rounded-md font-bold hover:bg-amber-400 transition-colors shadow-sm">
              Student Portal
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center space-x-4">
            <button className="text-sm font-bold text-blue-950 flex items-center bg-amber-500 px-3 py-1.5 rounded">
              <User className="w-4 h-4 mr-1" /> Login
            </button>
            <button 
              className="text-white p-2 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-[72px] md:top-[88px] left-0 w-full bg-white shadow-xl z-30 border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col py-4 px-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg text-gray-800 font-medium py-2 border-b border-gray-50 hover:text-blue-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 pb-2">
                <button className="w-full bg-amber-500 text-blue-950 font-bold px-6 py-3 rounded-md shadow text-center text-lg">
                  Admissions Portal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
