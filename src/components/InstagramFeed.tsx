import React from 'react';
import { ArrowRight, Instagram } from 'lucide-react';

const feedImages = [
  "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop"
];

export default function InstagramFeed() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h3 className="text-sm font-bold tracking-[0.2em] text-gray-900 uppercase mb-2">Kết nối với nhà</h3>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#ed6c4b] tracking-wide">INSTAGRAM</h2>
          </div>
          <a href="#" className="flex items-center gap-2 font-bold text-gray-900 border-b-2 border-gray-900 pb-1 hover:text-[#ed6c4b] hover:border-[#ed6c4b] transition-all group uppercase tracking-widest text-sm self-start md:self-auto shrink-0">
            Follow Ngay <ArrowRight size={20} className="stroke-[3] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {feedImages.map((src, idx) => (
            <a href="#" key={idx} className="group relative aspect-square block overflow-hidden rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow duration-300">
              <img 
                src={src} 
                alt={`Instagram feed ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              
              {/* Instagram Icon Overlay */}
              <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md text-gray-900 transform translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Instagram size={20} className="stroke-[2.5]" />
              </div>

              {/* Like/Comment Hover info (Optional Vibe) */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center gap-4 text-white text-sm font-bold">
                  <span className="flex items-center gap-1">❤️ {(idx * 137) % 800 + 100}</span>
                  <span className="flex items-center gap-1">💬 {(idx * 43) % 50 + 5}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
