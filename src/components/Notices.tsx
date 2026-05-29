import { motion } from 'motion/react';
import { FileText, Download, Calendar, ArrowRight } from 'lucide-react';

export function Notices() {
  const notices = [
    { title: "B.A semester examination dateline 2024", date: "Oct 25, 2024", isNew: true },
    { title: "List of holidays for the year 2024", date: "Jan 05, 2024", isNew: false },
    { title: "Notification regarding Post Matric Scholarship", date: "Sep 12, 2024", isNew: true },
    { title: "First merit list for Commerce admissions", date: "Jul 15, 2024", isNew: false },
    { title: "Timetable for internal assessments - Arts Block", date: "Oct 10, 2024", isNew: true },
    { title: "Guidelines for Youth Festival participation", date: "Aug 22, 2024", isNew: false },
  ];

  return (
    <section id="notices" className="py-12 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Quick Notice Board */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-[500px] flex flex-col relative">
              <div className="bg-blue-950 text-white px-5 py-3 font-bold flex justify-between items-center sticky top-0 z-10">
                <span className="flex items-center text-lg">
                  <FileText className="mr-2 w-5 h-5 text-amber-500" />
                  Notice Board
                </span>
                <span className="text-[10px] text-amber-500 uppercase tracking-widest">Updated Daily</span>
              </div>
              
              <div className="flex-1 overflow-hidden relative group p-2">
                <div className="absolute inset-0 overflow-y-auto px-4 pb-4 custom-scrollbar">
                  <div className="animate-marquee-vertical group-hover:pause-animation flex flex-col gap-3 py-4">
                    {/* Render list twice for smooth scrolling */}
                    {[...notices, ...notices].map((notice, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        key={idx} 
                        className="bg-slate-50 border-l-4 border-blue-900 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow hover:bg-blue-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="flex items-center text-xs text-blue-600 font-semibold bg-blue-100 px-2 py-0.5 rounded">
                              <Calendar className="w-3 h-3 mr-1" /> {notice.date}
                            </span>
                            {notice.isNew && (
                              <span className="text-[10px] bg-red-500 text-white font-bold px-1.5 py-0.5 rounded animate-pulse">NEW</span>
                            )}
                          </div>
                          <h4 className="text-gray-800 font-medium leading-tight">{notice.title}</h4>
                        </div>
                        <button className="flex items-center justify-center text-blue-600 hover:text-white border border-blue-600 hover:bg-blue-600 px-3 py-1.5 rounded text-sm font-medium transition-colors w-fit sm:w-auto self-start sm:self-center shrink-0">
                          <Download className="w-4 h-4 mr-1.5" /> PDF
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
                {/* Gradient overlays to smooth out scroll edge */}
                <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none"></div>
              </div>
              
              <div className="bg-gray-50 p-3 border-t border-gray-100 flex justify-center">
                <button className="text-blue-700 font-semibold text-sm flex items-center hover:text-amber-600 transition-colors">
                  View All Notices <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Downloads Block */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="bg-blue-900 rounded-xl shadow-lg p-6 text-white text-center flex-1 flex flex-col justify-center items-center group overflow-hidden relative">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <FileText className="w-16 h-16 text-amber-400 mb-4" />
              <h3 className="text-2xl font-bold font-serif mb-2">Admissions 2024</h3>
              <p className="text-blue-200 mb-6 text-sm">Download forms, prospectus, and fee structure for the current academic session.</p>
              <button className="w-full bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold py-3 rounded-lg shadow transition-colors flex items-center justify-center relative z-10">
                <Download className="w-5 h-5 mr-2" /> Download Prospectus
              </button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 flex-1">
              <h3 className="text-xl font-bold text-blue-950 mb-4 border-b pb-2 flex items-center">
                <Download className="mr-2 w-5 h-5 text-gray-500" />
                Quick Downloads
              </h3>
              <ul className="space-y-3">
                {['Admission Form', 'Syllabus PDF', 'Examination Form', 'Scholarship Form', 'Academic Calendar'].map((item, i) => (
                  <li key={i}>
                    <a href="#" className="flex justify-between items-center group border-b border-dashed border-gray-200 pb-2 hover:border-blue-300 transition-colors">
                      <span className="text-gray-700 group-hover:text-blue-700 font-medium transition-colors">{item}</span>
                      <Download className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
