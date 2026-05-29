import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export function PrincipalMessage() {
  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden max-w-5xl mx-auto p-8 md:p-0">
          <div className="flex flex-col md:flex-row gap-0 items-stretch">
            
            <div className="w-full md:w-2/5 p-8 flex flex-col items-center justify-center bg-slate-50 border-r border-slate-200">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-md mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Principal" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-blue-950">Dr. Placeholder Name</h3>
                <p className="text-amber-600 font-bold text-sm tracking-widest uppercase mt-1">Principal</p>
              </div>
            </div>
            
            <div className="w-full md:w-3/5 p-8 md:p-12 relative">
              <div className="absolute top-8 right-8 opacity-10">
                <Quote className="w-16 h-16 text-blue-900" />
              </div>
              
              <h2 className="text-2xl font-extrabold text-blue-950 mb-6">Principal's Desk</h2>
              
              <p className="text-slate-600 mb-6 leading-relaxed text-base italic">
                "Welcome to Government College Zira. Education is not merely the accumulation of facts, but the preparation of life itself. We strive to provide a holistic educational environment that nurtures intellectual growth, instills moral values, and builds strong character. Our goal is to empower rural youth with quality higher education to face the global challenges of tomorrow."
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
