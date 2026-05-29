import { BookOpen, MapPin, Phone, Mail, ChevronRight, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8 border-t-4 border-amber-500">
      <div className="container mx-auto px-4 md:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-4 text-sm">
          
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logo.jpg" 
                alt="GCZ Logo" 
                className="w-12 h-12 object-contain rounded-full bg-white border-2 border-amber-500 shrink-0"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><circle cx='50' cy='50' r='50' fill='%23ffffff'/><text x='50' y='55' font-family='Arial' font-weight='bold' font-size='30' fill='%231e3a8a' text-anchor='middle' dominant-baseline='middle'>GCZ</text></svg>";
                }}
              />
              <h3 className="text-lg font-bold text-white uppercase tracking-tight leading-tight">
                GOVERNMENT COLLEGE ZIRA
              </h3>
            </div>
            <p className="text-blue-200 text-sm mb-6 leading-relaxed">
              "Empowering Rural Youth through Quality Higher Education." Established in 1971, GCZ continues its legacy of academic excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-blue-950 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-blue-950 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-blue-950 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 border-b border-blue-800 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Academic Programs', 'Faculty', 'Alumni', 'Gallery'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-blue-200 hover:text-amber-400 text-sm flex items-center transition-colors">
                    <ChevronRight className="w-4 h-4 mr-2 text-amber-500" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 border-b border-blue-800 pb-2 inline-block">Important Links</h4>
            <ul className="space-y-3">
              {['Panjab University', 'Online Admissions', 'Student Portal', 'Syllabus', 'Examination', 'Tenders / Quotations'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-blue-200 hover:text-amber-400 text-sm flex items-center transition-colors">
                    <ChevronRight className="w-4 h-4 mr-2 text-amber-500" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 border-b border-blue-800 pb-2 inline-block">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-blue-200 text-sm">Government College Zira, Distt. Ferozepur, Punjab - 142047</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-blue-200 text-sm">01682-250665</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                <a href="mailto:gcz.fzr@gmail.com" className="text-blue-200 hover:text-white text-sm transition-colors">gcz.fzr@gmail.com</a>
              </li>
            </ul>
            
            <div className="mt-8 bg-blue-900 border border-blue-800 p-4 rounded-lg flex items-center justify-between">
              <div>
                <div className="text-blue-200 text-xs">Total Visitors</div>
                <div className="text-amber-400 font-bold font-mono text-xl tracking-wider">048291</div>
              </div>
              <div className="w-10 h-10 bg-blue-800 rounded flex items-center justify-center">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#0b132c] py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-blue-300/60">
          <p>&copy; {new Date().getFullYear()} Government College Zira. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">Design & Developed digitally with AI</p>
        </div>
      </div>
    </footer>
  );
}
