import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    { name: "Priya Sharma", role: "Alumni, B.A. Batch 2020", quote: "The environment at GCZ shaped my personality. The faculty is extremely supportive and the library was my second home.", rating: 5 },
    { name: "Gurpreet Singh", role: "Current Student, B.A.", quote: "Being part of the NSS unit here taught me the true value of community service. Proud to be a student of this college.", rating: 5 },
    { name: "Manpreet Kaur", role: "Alumni, Batch 2018", quote: "Quality education with minimal fees. The sports facilities helped me compete at the state level.", rating: 4 }
  ];

  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Alumni Voices</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-slate-600 text-base">Hear what our proud alumni have to say about their journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mt-8 relative"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-slate-200 rounded-full border-4 border-white overflow-hidden shadow-sm">
                 <img src={`https://ui-avatars.com/api/?name=${test.name.split(' ').join('+')}&background=1e3a8a&color=fff`} alt={test.name} />
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-slate-600 italic mb-6 leading-relaxed text-base">
                  "{test.quote}"
                </p>
                <h4 className="font-bold text-blue-950">{test.name}</h4>
                <p className="text-amber-600 text-[10px] uppercase tracking-widest font-bold mt-1">{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
