import { motion } from 'motion/react';
import { ArrowRight, BookOpen, GraduationCap, CalendarDays } from 'lucide-react';

export function Hero() {
  return (
    <section className="container mx-auto px-4 md:px-8 mt-6">
      <div className="relative w-full h-80 md:h-[500px] bg-blue-900 rounded-2xl overflow-hidden shadow-xl flex items-center">
        {/* Background Image Setup */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
            backgroundPosition: 'center 30%'
          }}
        ></div>

        <div className="relative z-10 px-8 md:px-16 w-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-3xl md:text-5xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Empowering Students Through Education & Character
            </h1>
            
            <p className="text-sm md:text-lg text-blue-100 mb-8 max-w-xl font-medium">
              Government College Zira, established in 1971, is a beacon of excellence spread across 32-acres, fostering leadership and community service in Punjab.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <a 
                href="#programs" 
                className="px-6 py-2.5 bg-amber-500 text-blue-950 rounded-lg font-bold shadow-lg text-center text-sm inline-block hover:bg-amber-400 transition-colors"
              >
                Explore Campus
              </a>
              <a 
                href="#admissions" 
                className="px-6 py-2.5 bg-transparent border border-white text-white rounded-lg font-bold text-sm text-center inline-block hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                Admissions 2024
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
