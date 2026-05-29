import { motion } from 'motion/react';
import { Shield, BookOpen, Users, Trophy } from 'lucide-react';

export function About() {
  const features = [
    { icon: <BookOpen className="w-6 h-6 text-white" />, title: "Academic Excellence", desc: "Rigorous curriculum and experienced faculty.", color: "bg-blue-600" },
    { icon: <Users className="w-6 h-6 text-white" />, title: "Community Service", desc: "Active NSS units promoting social responsibility.", color: "bg-amber-500" },
    { icon: <Trophy className="w-6 h-6 text-white" />, title: "Sports & Culture", desc: "Holistic development through rich extracurriculars.", color: "bg-emerald-600" },
    { icon: <Shield className="w-6 h-6 text-white" />, title: "Character Building", desc: "Focusing on ethics, discipline, and progress.", color: "bg-purple-600" },
  ];

  return (
    <section id="about" className="py-12 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
              <img 
                src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="College Campus" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 md:bottom-10 md:-right-10 bg-white p-4 rounded-xl shadow-xl border-l-4 border-amber-500 max-w-[200px] animate-bounce-slow flex items-center space-x-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">50+</p>
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Years of Legacy</p>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
          >
            <div className="flex items-center space-x-2 mb-3">
              <h4 className="text-blue-950 font-bold uppercase tracking-widest text-sm">About The Institution</h4>
              <div className="h-px bg-amber-500 w-12"></div>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-4xl font-extrabold text-blue-950 mb-6 leading-tight">
              A Legacy of <br/><span className="text-amber-500">Knowledge & Discipline</span>
            </h2>
            
            <p className="text-slate-600 mb-6 text-base leading-relaxed text-justify">
              <strong className="text-blue-900">Government College, Zira</strong>, established in 1971, is a premier government-run higher education institution affiliated with Panjab University, Chandigarh. Located in the heart of Zira, Punjab, the college has been a beacon of learning for over five decades.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed text-justify">
              Spread across a sprawling and lush green 32-acre campus, the institution offers quality undergraduate programs bridging Arts, Science, and Commerce domains. We focus not just on academic brilliance, but on comprehensive character building, leadership development, and fostering a strong spirit of community service among our students.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start">
                  <div className={`mt-1 mr-4 rounded-lg p-2.5 flex-shrink-0 ${feature.color} shadow-md`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
