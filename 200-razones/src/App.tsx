import { motion, useScroll, useTransform } from 'motion/react';
import { reasons } from './data';
import { ChevronDown, Play } from 'lucide-react';
import { useState } from 'react';

// Doodles to attach to reasons
const HeartDoodle = ({ className }: { className?: string }) => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const SparkleDoodle = ({ className }: { className?: string }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const UnderlineDoodle = ({ className }: { className?: string }) => (
  <svg width="100%" height="24" viewBox="0 0 200 24" fill="none" preserveAspectRatio="none" className={className}>
    <path d="M5 18C45 8 100 12 195 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" style={{ filter: 'drop-shadow(0px 2px 2px rgba(0,0,0,0.5))' }}/>
  </svg>
);

const StarDoodle = ({ className }: { className?: string }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const SwirlDoodle = ({ className }: { className?: string }) => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
    <path d="M21 12A9 9 0 1 1 12 3a7 7 0 0 1 7 7 5 5 0 0 1-5 5 3 3 0 0 1-3-3" />
  </svg>
);

export default function App() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 600], [0.8, 0]);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="min-h-screen bg-dark text-light font-serif selection:bg-gold/30 selection:text-light overflow-x-hidden relative">
      
      {/* Dynamic Background Image */}
      <motion.div 
        style={{ opacity: bgOpacity }}
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-dark/60 z-10" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-dark to-transparent z-10" />
        {!imageError ? (
          <img 
            src="/couple-bg.jpg" // Place your uploaded file exactly as this name in the public folder
            alt="Fondo romántico" 
            className="w-full h-full object-cover object-center"
            onError={() => setImageError(true)}
          />
        ) : (
          /* Fallback image if user hasn't uploaded 'couple-bg.jpg' yet */
          <img 
            src="https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=2000&auto=format&fit=crop" 
            alt="Fondo romántico" 
            className="w-full h-full object-cover filter grayscale opacity-50"
          />
        )}
      </motion.div>

      {/* Ambient static blur spots (visible when image fades) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#2A2A35] rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#1A1A1E] rounded-full blur-[120px] opacity-30"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 md:px-12 pt-10 flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-baseline gap-3">
            <span className="text-xs tracking-[0.3em] uppercase opacity-40 font-sans">Volumen II</span>
            <div className="h-[1px] w-8 md:w-12 bg-white/10"></div>
          </div>
          <div className="text-right">
            <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase opacity-40 font-sans hidden sm:block">Capítulo 2: Razones 101 — 200</p>
          </div>
        </header>

        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col items-center justify-center relative px-6 text-center max-w-4xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1.5, ease: "easeOut" }}
             className="flex flex-col items-center gap-6 drop-shadow-2xl"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-light">
              El capítulo <br/> 
              <span className="italic text-gold opacity-100">continúa...</span>
            </h1>
            <p className="text-lg md:text-xl opacity-80 max-w-md leading-relaxed font-sans mt-4 text-shadow-sm font-light">
              Porque 100 razones no bastaban para describir el universo que eres.
            </p>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 2, duration: 2 }}
             className="mt-16 flex items-center gap-4 group"
          >
            <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center transition-colors group-hover:border-gold/80 bg-dark/20 backdrop-blur-sm">
              <motion.div animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}>
                <ChevronDown size={14} className="opacity-90 group-hover:text-gold" />
              </motion.div>
            </div>
            <span className="text-[10px] tracking-[0.4em] uppercase font-sans opacity-60 group-hover:opacity-100 transition-opacity drop-shadow-md">Desliza para recordar</span>
          </motion.div>
        </section>

        {/* Reasons Section */}
        <section className="py-32 px-6 max-w-4xl mx-auto flex flex-col gap-40 md:gap-56 overflow-hidden">
           {reasons.map((reason, index) => {
             // Generate random rotations for the natural handwritten look
             const rot = (index % 3 === 0) ? -2 : (index % 2 === 0) ? 1 : -1;
             
             return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative flex flex-col items-center text-center max-w-2xl mx-auto"
                style={{ transform: `rotate(${rot}deg)` }}
              >
                 {/* Big Background Number */}
                 <span className="text-[100px] md:text-[140px] leading-none font-light opacity-5 absolute -top-16 md:-top-24 font-sans tracking-tighter select-none z-0">
                   {index + 101}
                 </span>

                 {/* Hand-drawn Doodles variations */}
                 {index % 4 === 0 && (
                   <HeartDoodle className="absolute -top-8 -right-4 md:-right-10 text-red-accent/70 w-8 md:w-10 transform rotate-12 drop-shadow-md" />
                 )}
                 {index % 5 === 2 && (
                   <SparkleDoodle className="absolute -top-8 -left-4 md:-left-12 text-gold/80 w-6 md:w-8 transform -rotate-12 drop-shadow-md" />
                 )}
                 {index % 7 === 3 && (
                   <HeartDoodle className="absolute top-1/2 -right-8 md:-right-16 text-light/40 w-8 transform -rotate-12" />
                 )}
                 {index % 6 === 1 && (
                   <StarDoodle className="absolute -bottom-4 -left-6 md:-left-12 text-gold/60 w-6 transform rotate-45" />
                 )}
                 {index % 8 === 5 && (
                   <SwirlDoodle className="absolute top-1/4 -left-10 md:-left-16 text-light/30 w-10 transform rotate-12" />
                 )}

                 {/* The Reason Text */}
                 <h2 
                   className="text-4xl md:text-5xl lg:text-6xl leading-relaxed md:leading-[1.4] px-4 font-marker text-light drop-shadow-lg"
                 >
                   {reason}
                 </h2>
                 
                 {/* Chalkboard / Marker underlines */}
                 {(index % 3 === 1) && (
                   <UnderlineDoodle className="absolute -bottom-4 left-0 w-[110%] -ml-[5%] text-gold/50 opacity-80" />
                 )}
                 {(index % 3 === 0) && (
                   <UnderlineDoodle className="absolute bottom-0 left-0 w-full text-light/20 opacity-60 transform rotate-2" />
                 )}

                 <div className="w-1 bg-gold/20 h-16 md:h-24 mt-16 md:mt-24 rounded-full relative z-10 hidden sm:block opacity-50"></div>
              </motion.div>
             )
           })}
        </section>

        {/* Climax Section */}
        <section className="min-h-screen flex flex-col items-center justify-center py-32 px-4 text-center">
           <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="w-full max-w-md mx-auto p-6 md:p-8 bg-white/[0.02] border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl relative"
           >
             {/* Dramatic Marker Hearts */}
             <HeartDoodle className="absolute -top-6 -left-6 text-red-accent/60 w-12 transform -rotate-12 drop-shadow-lg" />
             <HeartDoodle className="absolute -bottom-6 -right-6 text-red-accent/60 w-14 transform rotate-12 drop-shadow-lg" />
             <SparkleDoodle className="absolute -top-4 -right-4 text-gold/60 w-8 transform rotate-45" />

             <p className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-4 font-sans text-center">
               El final del camino
             </p>
             <h3 className="text-3xl md:text-4xl mb-12 font-marker leading-relaxed text-light/90">
               Y la razón para <br/>
               <span className="relative inline-block text-red-accent mt-2">
                 NO
                 <svg className="absolute top-1/2 left-0 w-full h-[10px] -mt-[5px] text-red-accent opacity-90" preserveAspectRatio="none" viewBox="0 0 100 10">
                   <path d="M0 5 Q 50 10 100 2" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                 </svg>
               </span> amarte...
             </h3>
             
             {/* Video Container (Google Drive Embed) */}
             <div className="aspect-[9/16] md:aspect-video w-full bg-black/80 rounded-xl flex items-center justify-center border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
               <iframe 
                  className="absolute inset-0 w-full h-full z-20"
                  src="https://drive.google.com/file/d/1JrbCz-snGzxSthlIiMVYtrAp7RHnCWH1/preview" 
                  title="Razón para no amarte" 
                  frameBorder="0" 
                  allow="autoplay; fullscreen" 
                  allowFullScreen
               ></iframe>
               
               {/* Decorative background blur behind video */}
               <div className="absolute inset-0 bg-gradient-to-tr from-[#1A1A1E]/80 to-transparent z-10 pointer-events-none" />
             </div>
           </motion.div>
        </section>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-10 flex justify-between items-end max-w-7xl mx-auto">
          <div className="text-[9px] tracking-[0.5em] uppercase opacity-30 font-sans">
            Eterno & Sincero
          </div>
          <div className="flex gap-4">
            <div className="w-1 h-1 bg-gold rounded-full"></div>
            <div className="w-1 h-1 bg-gold opacity-40 rounded-full"></div>
            <div className="w-1 h-1 bg-gold opacity-10 rounded-full"></div>
          </div>
        </footer>
      </div>
    </div>
  );
}
