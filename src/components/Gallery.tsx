import { motion } from 'motion/react';
import { ImageIcon } from 'lucide-react'; // renamed standard Icon to avoid naming conflict. Instead we don't strictly need the icon unless building categories.

export function Gallery() {
  const images = [
    { src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Annual Functions" },
    { src: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Sports Meet" },
    { src: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "NSS Camps" },
    { src: "https://images.unsplash.com/photo-1511632765486-a01c80cf8cb4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Campus Life" },
    { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "College Events" },
    { src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Cultural Programs" }
  ];

  return (
    <section id="gallery" className="py-12 bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Campus Gallery</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-4"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['All', 'Annual Functions', 'Sports Meet', 'NSS Camps', 'Campus Life'].map((cat, idx) => (
            <button 
              key={idx}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${idx === 0 ? 'bg-blue-950 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-200 border border-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="relative rounded-lg overflow-hidden group shadow-sm cursor-pointer aspect-video border border-slate-200"
            >
              <img src={img.src} alt={img.tag} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-blue-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                <span className="text-white font-bold text-center px-4">
                  {img.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <button className="bg-white border-2 border-blue-900 text-blue-900 font-bold px-8 py-3 rounded hover:bg-blue-900 hover:text-white transition-colors">
            View Complete Gallery
          </button>
        </div>
      </div>
    </section>
  );
}
