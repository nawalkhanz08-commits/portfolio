import { motion } from 'framer-motion';

export const Showreel = () => {
  return (
    <section id="showreel" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl w-full mx-auto px-5 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[32px] md:text-5xl font-bold text-white mb-6 tracking-wide">
            My <span className="text-primary">Showreel</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-secondary-text max-w-2xl mx-auto">
            50 seconds: web development, graphic design, video editing and social media content.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl overflow-hidden border border-white/10 shadow-[0_10px_40px_rgba(59,130,246,0.2)]"
        >
          <video controls preload="metadata" poster="/showreel-cover.jpg" className="w-full aspect-video bg-black">
            <source src="/showreel.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
          {[
            { src: '/video-logo.mp4', title: 'Logo Design' },
            { src: '/video-reels.mp4', title: 'Reels & Shorts Editing' },
            { src: '/video-web.mp4', title: 'Website Design' },
            { src: '/video-thumb.mp4', title: 'YouTube Thumbnails' },
            { src: '/video-logos.mp4', title: 'Premium Logo Designs' },
          ].map((v) => (
            <div key={v.src} className="glass rounded-3xl overflow-hidden border border-white/10">
              <video controls preload="metadata" className="w-full aspect-video bg-black">
                <source src={v.src} type="video/mp4" />
              </video>
              <p className="p-4 text-white font-semibold">{v.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
