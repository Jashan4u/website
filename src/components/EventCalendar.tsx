import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin, Clock, X, Tag } from 'lucide-react';

interface CollegeEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  location: string;
  type: 'Academic' | 'Sports' | 'Cultural' | 'Community' | 'Seminar';
  description: string;
}

const EVENTS: CollegeEvent[] = [
  { id: '1', title: 'Zonal Youth Festival', date: '2026-05-15', time: '09:00 AM', location: 'College Auditorium', type: 'Cultural', description: 'Annual zonal youth festival featuring folk dances, music, and theatrical performances.' },
  { id: '2', title: 'National Science Day', date: '2026-05-22', time: '10:00 AM', location: 'Science Block', type: 'Academic', description: 'Science exhibitions and guest lectures by prominent scientists.' },
  { id: '3', title: 'NSS Blood Donation Camp', date: '2026-05-28', time: '10:00 AM', location: 'Main Ground', type: 'Community', description: 'A mega blood donation camp organized by the NSS unit in collaboration with Civil Hospital.' },
  { id: '4', title: 'Tech Symposium 2026', date: '2026-06-05', time: '11:00 AM', location: 'IT Block Seminar Hall', type: 'Academic', description: 'State-level symposium on emerging technologies and AI advancements.' },
  { id: '5', title: 'Annual Sports Meet', date: '2026-06-12', time: '08:00 AM', location: 'College Playground', type: 'Sports', description: 'Inter-departmental athletics and team sports competitions.' },
  { id: '6', title: 'Career Counseling Seminar', date: '2026-06-20', time: '10:30 AM', location: 'Room 204', type: 'Seminar', description: 'Guidance session for final year students on competitive exams and placements.' },
  { id: '7', title: 'Alumni Meet & Greet', date: '2026-07-02', time: '04:00 PM', location: 'College Canteen Area', type: 'Community', description: 'An informal gathering of former GCZ students to reconnect and share experiences.' },
];

const TYPE_COLORS = {
  Academic: 'bg-blue-100 text-blue-800 border-blue-200',
  Sports: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Cultural: 'bg-purple-100 text-purple-800 border-purple-200',
  Community: 'bg-amber-100 text-amber-800 border-amber-200',
  Seminar: 'bg-rose-100 text-rose-800 border-rose-200'
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June', 
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); // May 2026, roughly matching current period
  const [selectedEvent, setSelectedEvent] = useState<CollegeEvent | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getEventsForDay = (day: number) => {
    const padMonth = String(month + 1).padStart(2, '0');
    const padDay = String(day).padStart(2, '0');
    const dateStr = `${year}-${padMonth}-${padDay}`;
    return EVENTS.filter(e => e.date === dateStr);
  };

  const daysArr = Array.from({ length: firstDayOfMonth }, () => null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  );

  return (
    <section id="calendar" className="py-12 bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Event Calendar</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-slate-600 text-base">Stay updated with upcoming activities, seminars, and campus events.</p>
        </div>

        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-blue-950 flex items-center">
              <CalendarIcon className="w-6 h-6 mr-3 text-amber-500" />
              {MONTH_NAMES[month]} {year}
            </h3>
            <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
              <button 
                onClick={handlePrevMonth}
                className="p-2 text-slate-600 hover:bg-white hover:text-blue-950 hover:shadow-sm rounded transition-all"
                aria-label="Previous Month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="w-px bg-slate-300 mx-1"></div>
              <button 
                onClick={handleNextMonth}
                className="p-2 text-slate-600 hover:bg-white hover:text-blue-950 hover:shadow-sm rounded transition-all"
                aria-label="Next Month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="bg-slate-100 p-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                {day}
              </div>
            ))}
            
            {daysArr.map((day, idx) => {
              const dayEvents = day ? getEventsForDay(day) : [];
              const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();

              return (
                <div key={idx} className={`min-h-[100px] md:min-h-[120px] p-2 transition-colors ${day ? 'bg-white hover:bg-slate-50' : 'bg-slate-50/50'}`}>
                  {day && (
                    <>
                      <div className="flex justify-end mb-1">
                        <span className={`text-sm font-semibold w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-blue-950 text-white' : 'text-slate-700'}`}>
                          {day}
                        </span>
                      </div>
                      
                      {/* Desktop Events View */}
                      <div className="hidden md:block space-y-1">
                        {dayEvents.map(evt => (
                          <div 
                            key={evt.id}
                            onClick={() => setSelectedEvent(evt)}
                            className={`text-[10px] sm:text-xs font-medium truncate px-2 py-1 rounded cursor-pointer border hover:opacity-80 transition-opacity ${TYPE_COLORS[evt.type]}`}
                            title={evt.title}
                          >
                            {evt.title}
                          </div>
                        ))}
                      </div>

                      {/* Mobile Events View (Dots) */}
                      <div className="md:hidden flex flex-wrap gap-1 mt-1 justify-end">
                        {dayEvents.map(evt => {
                          // Extract base color class for the dot
                          const dotColor = TYPE_COLORS[evt.type].split(' ')[0];
                          return (
                            <div 
                              key={evt.id}
                              onClick={() => setSelectedEvent(evt)}
                              className={`w-2.5 h-2.5 rounded-full ${dotColor} cursor-pointer`}
                              title={evt.title}
                            />
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-4 items-center justify-center text-xs font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-100 border border-blue-200"></div> Academic</span>
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-200"></div> Sports</span>
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-purple-100 border border-purple-200"></div> Cultural</span>
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-amber-100 border border-amber-200"></div> Community</span>
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-rose-100 border border-rose-200"></div> Seminar</span>
          </div>

        </div>
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
            >
              <div className={`px-6 py-4 border-b flex justify-between items-center ${TYPE_COLORS[selectedEvent.type].split(' ')[0]}`}>
                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-white/50 backdrop-blur ${TYPE_COLORS[selectedEvent.type].split(' ')[1]}`}>
                  {selectedEvent.type}
                </span>
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="p-1 hover:bg-white/50 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-950 mb-4">{selectedEvent.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-slate-600">
                    <CalendarIcon className="w-5 h-5 mr-3 text-amber-500" />
                    <span>{new Date(selectedEvent.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Clock className="w-5 h-5 mr-3 text-amber-500" />
                    <span>{selectedEvent.time}</span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <MapPin className="w-5 h-5 mr-3 text-amber-500" />
                    <span>{selectedEvent.location}</span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="font-bold text-blue-950 flex items-center mb-2">
                    <Tag className="w-4 h-4 mr-2 text-slate-400" /> Event Details
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {selectedEvent.description}
                  </p>
                </div>
              </div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="px-6 py-2 bg-blue-950 hover:bg-blue-900 text-white font-bold rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
