import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProjectModal from '../components/ProjectModal';
import { projectsData, testimonialsData } from '../data';

export default function Home({ showHero }: { showHero: boolean }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-x-hidden selection:bg-gold/20 pb-20">
      
      {/* Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1, filter: 'blur(10px)' }}
            animate={showHero ? { scale: 1.05, filter: 'blur(3px)' } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="/hero.png" 
            alt="Aerial architecture" 
            className="w-full h-full object-cover object-center" 
          />
          <div className="absolute inset-0 bg-ink/40"></div>
          {/* Vignette effect */}
          <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.8)] pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-ink/30"></div>
        </div>
        
        <div className="relative z-10 container-projects px-8 md:px-14 w-full h-full flex flex-col justify-between py-32">
          <div></div>
          <div className="text-center md:text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={showHero ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
              className="md:col-span-2 text-gold text-7xl md:text-8xl font-display italic drop-shadow-lg"
            >
              da
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={showHero ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="md:col-span-8 text-center"
            >
              <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] text-white leading-[1.05] drop-shadow-2xl font-medium tracking-tight">
                Quiet <span className="block mt-2">architecture,</span> <span className="block mt-3 text-gold-gradient italic font-normal">composed with care.</span>
              </h1>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={showHero ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="md:col-span-2 text-right hidden md:block text-white/90 text-[11px] tracking-luxe leading-loose uppercase drop-shadow-md"
            >
              <div className="text-gold mb-2 font-bold">Studio</div>
              <div>Ajmer • Pushkar</div>
              <div>Kishangarh • Beawar</div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={showHero ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex justify-between items-end text-[10px] tracking-luxe uppercase text-white/90 drop-shadow-md"
          >
            <div>EST / 2009</div>
            <div className="flex flex-col items-center gap-2">
              <span>Scroll</span>
              <motion.div 
                animate={{ y: [0, 8, 0] }} 
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-px h-6 bg-gold"
              />
            </div>
            <div className="hidden md:block">Architecture By Intention</div>
          </motion.div>
        </div>
      </section>

      {/* Projects - Horizontal 2x3 Grid */}
      <section id="work" className="py-32 container-projects px-8 md:px-14 overflow-hidden bg-background">
        <div className="flex justify-between items-baseline mb-16 border-b border-border/50 pb-8">
          <h2 className="text-5xl md:text-6xl text-ink font-display font-light">projects</h2>
          <div className="flex items-center gap-6">
            <span className="text-[11px] tracking-luxe uppercase text-ink/60 hidden md:inline-block">Selected Work • {projectsData.length}</span>
            <Link to="/projects" className="text-[11px] tracking-luxe uppercase text-gold hover:text-ink transition-colors border border-gold px-4 py-2 rounded-full">
              View All
            </Link>
          </div>
        </div>

        {/* Scrollable Container */}
        <div 
          className="grid grid-rows-2 grid-flow-col gap-6 md:gap-10 overflow-x-auto pb-12 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          style={{ gridAutoColumns: 'minmax(280px, 35vw)' }}
        >
          {projectsData.map((project) => (
            <div 
              key={project.id} 
              className="group cursor-pointer snap-start flex flex-col"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden flex-grow aspect-[4/3] md:aspect-[3/2] bg-muted mb-4">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="bg-background/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                    <span className="text-[10px] tracking-luxe uppercase text-ink font-medium">{project.location}</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-start mt-auto">
                <div>
                  <h3 className="text-base md:text-lg font-medium text-ink mb-1 group-hover:text-gold transition-colors">{project.title}</h3>
                  <p className="text-[10px] tracking-luxe uppercase text-ink/60">{project.category}</p>
                </div>
                <span className="text-[10px] tracking-luxe uppercase text-ink/60">{project.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio */}
      <section id="studio" className="py-32 bg-background relative overflow-hidden">
        <div className="container-content px-8 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-7">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-6 h-px bg-gold"></div>
                <span className="text-[10px] tracking-luxe uppercase text-gold">Studio</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl text-ink leading-tight mb-8">
                A practice devoted to the <span className="text-gold italic font-display">poetry of place.</span>
              </h2>
              <p className="text-ink/80 text-base md:text-[15px] max-w-lg mb-16 leading-relaxed">
                For over fifteen years, Design Ahead Architects has shaped residences, workplaces and hospitality interiors across Rajasthan — building a vocabulary of quiet luxury rooted in proportion, material and light.
              </p>
              
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50">
                <div>
                  <div className="text-3xl md:text-4xl text-gold font-display italic mb-2">180+</div>
                  <div className="text-[10px] tracking-luxe uppercase text-ink/60">Projects Realised</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl text-gold font-display italic mb-2">15</div>
                  <div className="text-[10px] tracking-luxe uppercase text-ink/60">Years in Practice</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl text-gold font-display italic mb-2">06</div>
                  <div className="text-[10px] tracking-luxe uppercase text-ink/60">Cities Served</div>
                </div>
              </div>
            </div>
            <div className="md:col-span-5">
              <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-muted relative">
                <img src="/studio.png" alt="Studio Interior" className="w-full h-full object-cover" />
                <div className="absolute inset-0 ring-1 ring-inset ring-ink/5"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-ink text-background relative">
        <div className="container-projects px-8 md:px-14">
          <div className="flex justify-between items-center mb-24">
            <div className="flex items-center gap-4">
              <div className="w-6 h-px bg-gold"></div>
              <span className="text-[10px] tracking-luxe uppercase text-gold">Testimonials</span>
            </div>
            <span className="text-[10px] tracking-luxe uppercase text-background/50">Since 2009</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 relative flex flex-col md:flex-row gap-8">
              {/* Project Image associated with Testimonial */}
              <div className="w-full md:w-2/5 aspect-[4/5] overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={activeTestimonial}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    src={testimonialsData[activeTestimonial].image}
                    alt={testimonialsData[activeTestimonial].project}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                </AnimatePresence>
              </div>

              {/* Quote and Author */}
              <div className="w-full md:w-3/5 flex flex-col justify-center relative">
                <span className="absolute -top-16 left-0 text-8xl text-gold font-display select-none opacity-50">"</span>
                <div className="min-h-[200px] flex items-center relative z-10">
                  <AnimatePresence mode="wait">
                    <motion.blockquote 
                      key={activeTestimonial}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.5 }}
                      className="text-2xl md:text-3xl lg:text-4xl text-background font-display font-light leading-snug"
                    >
                      {testimonialsData[activeTestimonial].quote}
                    </motion.blockquote>
                  </AnimatePresence>
                </div>
                
                <div className="flex justify-between items-end border-t border-background/10 pt-8 mt-8">
                  <div>
                    <div className="text-sm font-medium mb-1">{testimonialsData[activeTestimonial].author}</div>
                    <div className="text-[10px] tracking-luxe uppercase text-background/50">{testimonialsData[activeTestimonial].project}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] tracking-luxe uppercase text-gold mb-1">Location</div>
                    <div className="text-xs text-background/70">{testimonialsData[activeTestimonial].location}</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Auto-scrolling selectors */}
            <div className="lg:col-span-4 flex flex-col gap-6 lg:pl-16 lg:border-l border-background/10">
              {testimonialsData.map((t, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`text-left group flex items-center gap-6 pb-6 border-b border-background/10 transition-all ${activeTestimonial === idx ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                >
                  <span className={`text-[10px] tracking-luxe uppercase ${activeTestimonial === idx ? 'text-gold' : 'text-background/50'}`}>
                    0{idx + 1}
                  </span>
                  <span className="text-sm relative text-background">
                    {t.author}
                    {activeTestimonial === idx && (
                      <motion.div 
                        layoutId="activeIndicator"
                        className="absolute -bottom-[25px] left-0 right-0 h-px bg-gold"
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectModal selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
    </div>
  );
}
