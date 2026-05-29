import { motion } from 'motion/react';
import { Calendar, ArrowRight, Activity, Image as ImageIcon } from 'lucide-react';

export function NewsActivities() {
  const news = [
    { title: "Annual Sports Meet Concludes Successfully", date: "Mar 15, 2024", cat: "Sports", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "NSS 7-Day Special Camp Inaugurated", date: "Feb 20, 2024", cat: "NSS", img: "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Inter-College Debate Competition Winners", date: "Jan 10, 2024", cat: "Cultural", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  const activities = [
    { name: "Sports", icon: <Activity className="w-8 h-8" />, color: "bg-orange-500" },
    { name: "NSS units", icon: <UsersIcon className="w-8 h-8" />, color: "bg-blue-500" },
    { name: "Cultural Events", icon: <ImageIcon className="w-8 h-8" />, color: "bg-pink-500" },
    { name: "Seminars", icon: <span className="text-2xl font-bold">🎤</span>, color: "bg-purple-500" },
    { name: "Tours", icon: <span className="text-2xl font-bold">🚌</span>, color: "bg-green-500" },
    { name: "Exhibitions", icon: <span className="text-2xl font-bold">🔬</span>, color: "bg-teal-500" },
  ];

  return (
    <section className="py-12 bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">College Updates & Activities</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-slate-600 text-base">Stay connected with the vibrant life on campus.</p>
        </div>

        {/* Two Columns: News Cards vs Small Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Latest News */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {news.map((item, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx} 
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 group hover:shadow-xl transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute top-4 left-4 z-10 bg-amber-500 text-blue-950 text-xs font-bold px-3 py-1 rounded shadow-md">
                    {item.cat}
                  </div>
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-5">
                  <span className="flex items-center text-sm text-slate-500 mb-2">
                    <Calendar className="w-4 h-4 mr-2 text-amber-500" /> {item.date}
                  </span>
                  <h3 className="text-lg font-bold text-blue-950 leading-tight mb-3 group-hover:text-amber-600 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <button className="text-blue-900 font-bold text-sm flex items-center hover:text-amber-600 transition-colors">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </motion.div>
            ))}
             <div className="bg-blue-50 rounded-xl flex flex-col items-center justify-center p-8 text-center border border-blue-100 hover:bg-blue-100 transition-colors group cursor-pointer">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                 <ArrowRight className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-blue-900">View All News</h3>
               <p className="text-gray-500 text-sm mt-2">Browse the complete archive of college press releases and news.</p>
             </div>
          </div>

          {/* Student Activities */}
          <div className="bg-blue-950 rounded-xl p-8 relative overflow-hidden shadow-2xl">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900 rounded-full blur-3xl -mr-32 -mt-32"></div>
            
            <h3 className="text-2xl font-bold text-white mb-6 font-serif flex items-center relative z-10">
              <span className="w-1 h-8 bg-amber-500 rounded-full mr-3 inline-block"></span>
              Student Life
            </h3>
            
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {activities.map((act, idx) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  key={idx} 
                  className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/10 rounded-lg p-4 flex flex-col items-center text-center cursor-pointer transition-all hover:-translate-y-1 group"
                >
                  <div className={`p-3 rounded-full mb-3 text-white shadow-lg ${act.color} group-hover:scale-110 transition-transform`}>
                    {act.icon}
                  </div>
                  <span className="text-blue-50 font-medium text-sm">{act.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// A simple icon component since we don't have all explicitly named in lucide
function UsersIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
  )
}
