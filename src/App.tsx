/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { NoticeTicker } from './components/NoticeTicker';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Notices } from './components/Notices';
import { NewsActivities } from './components/NewsActivities';
import { EventCalendar } from './components/EventCalendar';
import { Programs } from './components/Programs';
import { Facilities } from './components/Facilities';
import { PrincipalMessage } from './components/PrincipalMessage';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-amber-500 selection:text-white">
      <Navbar />
      <NoticeTicker />
      
      <main className="flex-1">
        <Hero />
        <About />
        <Notices />
        <NewsActivities />
        <EventCalendar />
        <Programs />
        <Facilities />
        <PrincipalMessage />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <button className="w-12 h-12 bg-green-500 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-green-600 hover:scale-110 transition-all cursor-pointer group">
          <MessageCircle className="w-6 h-6" />
          <span className="absolute right-14 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-medium">WhatsApp Us</span>
        </button>
      </div>
    </div>
  );
}
