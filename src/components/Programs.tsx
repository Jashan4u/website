import { motion } from 'motion/react';
import { BookOpen, CheckCircle, GraduationCap } from 'lucide-react';

export function Programs() {
  const subjects = [
    "English", "Hindi", "Political Science", "Economics", 
    "Geography", "History", "Computer Science", "Physical Education"
  ];

  return (
    <section id="programs" className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Academic Programs</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-slate-600 text-base">Comprehensive curriculum designed to foster critical thinking and professional skills.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Main Program Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col"
          >
            <div className="p-8 flex-1">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-1">Undergraduate</div>
                  <h3 className="text-2xl font-extrabold text-blue-950">Bachelor of Arts <span className="text-slate-500 text-xl font-medium">(B.A.)</span></h3>
                </div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
              </div>
              
              <p className="text-gray-600 mb-8 leading-relaxed">
                A 3-year full-time undergraduate program offering a profound foundation in humanities, languages, and social sciences, equipping students for diverse career paths.
              </p>

              <h4 className="font-semibold text-gray-900 mb-4">Elective Subjects Offered:</h4>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-y-3 gap-x-4">
                {subjects.map((sub, idx) => (
                  <div key={idx} className="flex items-center text-gray-700 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 shrink-0" /> {sub}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded text-center transition-colors">
                  View Syllabus
                </button>
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded text-center transition-colors">
                  Fee Structure
                </button>
              </div>
            </div>
          </motion.div>

          {/* Additional info side */}
          <div className="flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-blue-900 rounded-2xl shadow-sm p-8 text-white h-full flex flex-col justify-center relative overflow-hidden"
            >
              <div className="absolute -right-10 -bottom-10 opacity-10">
                <GraduationCap className="w-48 h-48" />
              </div>
              <h3 className="text-2xl font-bold font-serif mb-4 text-amber-400">Why choose us?</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-start">
                  <span className="bg-amber-500 text-blue-950 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 shrink-0 mt-0.5">1</span>
                  <span>Highly qualified and experienced faculty members.</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-amber-500 text-blue-950 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 shrink-0 mt-0.5">2</span>
                  <span>Modern instructional methods with smart classrooms.</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-amber-500 text-blue-950 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 shrink-0 mt-0.5">3</span>
                  <span>Focus on holistic development via extracurriculars.</span>
                </li>
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-amber-500 rounded-2xl shadow-lg p-6 flex items-center justify-between group cursor-pointer hover:bg-amber-400 transition-colors"
            >
              <div>
                <h4 className="text-blue-950 font-bold text-xl mb-1">Admissions Open</h4>
                <p className="text-blue-900/80 text-sm font-medium">Session 2024-2025</p>
              </div>
              <div className="bg-white text-blue-950 p-3 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
