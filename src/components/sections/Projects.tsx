
import { motion, AnimatePresence } from 'framer-motion';


const projects = [
  {
    id: 1,
    title: 'FutureHome - Solar Platform',
    description: 'Solar, EV and smart-home platform with product catalogue, customer accounts and an admin dashboard. React and TypeScript front end with Supabase backend.',
    image: '/project-futurehome.jpg',
    category: 'Web Development',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    github: 'https://github.com/nawalkhanz08-commits/futurehome',
    demo: 'https://futurehome-kappa.vercel.app'
  },
  {
    id: 2,
    title: 'StreamFlix - Streaming UI with Live API',
    description: 'Netflix-style streaming interface with live show data and real posters fetched from the free TVMaze API, plus instant search.',
    image: '/project-streamflix.jpg',
    category: 'Web Development',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '/demo/netflix/'
  },
  {
    id: 3,
    title: 'Coffee Shop Interactive App',
    description: 'Coffee shop website with menu, live order calculator and WhatsApp ordering: customers pick a drink, add their details and the order arrives on WhatsApp.',
    image: '/project-coffee.jpg',
    category: 'Web Development',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp Order'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '/demo/coffee/'
  },
  {
    id: 4,
    title: 'Sakoon e Dil - Brand & Reels',
    description: 'Logo, brand identity and daily voice-over reels for an Islamic reminders account on Instagram, TikTok and YouTube. Best reel reached 1,100+ views and 120+ likes in one day.',
    image: '/work-sakoon-logo.jpg',
    category: 'Graphic Design & Video',
    tech: ['Logo Design', 'Reels', 'Video Editing', 'Captions'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '#'
  },
  {
    id: 5,
    title: 'Hansi Adda - YouTube Channel',
    description: 'Logo, banner, thumbnails and family entertainment videos: riddles, cartoon stories and funny Shorts for YouTube.',
    image: '/work-hansi-logo.jpg',
    category: 'Graphic Design & Video',
    tech: ['Logo', 'Banner', 'Thumbnails', 'YouTube'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '#'
  },
  {
    id: 6,
    title: '365-Day Islamic Journal',
    description: '407-page fillable PDF journal designed for phone and print: daily ayat, activities, dua pages, Ramzan and habit trackers, in black and white editions.',
    image: '/work-thumbnail.jpg',
    category: 'Graphic Design',
    tech: ['PDF Design', 'Layout', 'Print Design'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '#'
  },
  {
    id: 7,
    title: 'Seekho Coding - Education Brand',
    description: 'Logo and teaching reels for a web development education account in Urdu.',
    image: '/work-seekho-logo.jpg',
    category: 'Graphic Design & Video',
    tech: ['Logo', 'Reels', 'Education'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '#'
  },
  {
    id: 8,
    title: 'Service Posters',
    description: 'Poster designs for logo design, reels editing and website services, made for social media promotion.',
    image: '/poster-collage.jpg',
    category: 'Graphic Design',
    tech: ['Posters', 'Social Media', 'Branding'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '/poster-collage.jpg'
  },
  {
    id: 9,
    title: 'Premium Logo Designs',
    description: 'Unique logo concepts for different brands: golden coffee cup, emerald geometric fox for a tech startup, and rose-gold lotus for a beauty salon.',
    image: '/logo-designs.jpg',
    category: 'Graphic Design',
    tech: ['Logo Design', 'Branding', 'Brand Identity'],
    github: 'https://github.com/nawalkhanz08-commits',
    demo: '/logo-designs.jpg'
  }
];

export const Projects = () => {

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl w-full mx-auto px-5 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[32px] md:text-5xl font-bold text-white mb-6 text-center w-full tracking-wide">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full mb-16" />
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {projects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, type: "spring" }}
                className="group relative h-full"
              >
                <div className="h-full glass rounded-3xl overflow-hidden flex flex-col border border-white/10 transition-all duration-500 hover:border-primary/50 hover:shadow-[0_10px_40px_rgba(59,130,246,0.2)] hover:-translate-y-2">
                  
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden w-full">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C18] via-transparent to-transparent opacity-80" />
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-black/50 backdrop-blur-md text-white rounded-full border border-white/20 shadow-lg">
                        {project.category}
                      </span>
                    </div>
                    {project.demo && project.demo !== '#' && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:scale-[1.03] transition-transform">
                        Live Demo
                      </a>
                    )}
                  </div>
                  
                  {/* Content Container */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10 bg-[#080C18]/60 backdrop-blur-sm -mt-2 rounded-t-3xl border-t border-white/5">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-secondary-text leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>
                    
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs font-semibold text-blue-200 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.1)]">
                          {t}
                        </span>
                      ))}
                    </div>
                    {project.demo && project.demo !== '#' && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:scale-[1.03] transition-transform">
                        Live Demo
                      </a>
                    )}
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
