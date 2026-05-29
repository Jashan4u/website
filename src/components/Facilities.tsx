import { motion } from 'motion/react';
import { Book, Monitor, Users, Coffee, Dumbbell, ShieldCheck, Wifi, Video } from 'lucide-react';

export function Facilities() {
  const facilities = [
    { icon: <Book className="w-8 h-8" />, title: "Library", desc: "Well-stocked library with over 11,000+ books, journals, and digital resources." },
    { icon: <Video className="w-8 h-8" />, title: "Smart Classrooms", desc: "Interactive digital boards and projectors for modern audio-visual learning." },
    { icon: <Monitor className="w-8 h-8" />, title: "Computer Labs", desc: "State-of-the-art labs with latest software and high-speed internet." },
    { icon: <Users className="w-8 h-8" />, title: "Seminar Hall", desc: "Spacious hall for workshops, guest lectures, and student presentations." },
    { icon: <Dumbbell className="w-8 h-8" />, title: "Playground", desc: "Vast sports grounds for athletics, cricket, football, and outdoor games." },
    { icon: <Coffee className="w-8 h-8" />, title: "Canteen", desc: "Hygienic campus cafeteria serving nutritious meals and snacks." },
    { icon: <Users className="w-8 h-8" />, title: "Girls Common Room", desc: "Dedicated safe space for female students with basic amenities." },
    { icon: <Wifi className="w-8 h-8" />, title: "Internet & WiFi", desc: "Campus-wide secure wireless network for academic research." },
    { icon: <ShieldCheck className="w-8 h-8" />, title: "CCTV Surveillance", desc: "24/7 security monitoring ensuring safety across the campus." },
  ];

  return (
    <section id="facilities" className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Campus Facilities</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-slate-600 text-base">Providing a conducive environment for academic and personal growth.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {facilities.map((fac, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="bg-white border border-slate-200 p-5 rounded-2xl hover:shadow-md transition-all group flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-900 rounded-lg flex items-center justify-center mb-3 group-hover:bg-amber-500 group-hover:text-blue-950 transition-colors duration-300">
                {fac.icon}
              </div>
              <h3 className="text-sm font-bold text-blue-950 mb-1">{fac.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
