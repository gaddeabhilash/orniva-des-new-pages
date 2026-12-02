import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSanityData } from '../hooks/useSanityData';
import { PROJECT_DETAIL_QUERY } from '../lib/queries';
import { resolveImageUrl } from '../lib/sanity';

const TiltCard = ({ children, className, onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], [0, 100]);
  const background = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.2) 0%, transparent 60%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className={className} onClick={onClick}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full rounded-[24px] overflow-hidden shadow-2xl transition-shadow duration-300 group border border-white/10 cursor-pointer"
      >
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 mix-blend-overlay"
          style={{ background }}
        />
        {/* Adds a deep 3D push effect to the content inside */}
        <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }} className="w-full h-full absolute inset-0">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

const ProjectDetail = () => {
  const { id } = useParams();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const rawProject = useSanityData(PROJECT_DETAIL_QUERY, null, { id });

  const project = rawProject
    ? {
        ...rawProject,
        heroImg: resolveImageUrl(rawProject.heroImg),
        gallery: Array.isArray(rawProject.gallery)
          ? rawProject.gallery.map((item) => resolveImageUrl(item)).filter(Boolean)
          : [],
      }
    : {
        title: '',
        cat: '',
        heroImg: '',
        gallery: [],
      };

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') {
        setSelectedIndex(prev => prev === project.gallery.length - 1 ? 0 : prev + 1);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(prev => prev === 0 ? project.gallery.length - 1 : prev - 1);
      }
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, project.gallery.length]);

  return (
    <div className="bg-[#050505] text-white">
      <Helmet>
        <title>{project.title ? `${project.title} | Orniva Design Studio` : 'Project | Orniva Design Studio'}</title>
        <meta name="description" content={`${project.title || 'Project'}${project.cat ? ` — ${project.cat}` : ''} interior design project by Orniva Design Studio.`} />
      </Helmet>

      {/* Hero Image */}
      <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        {project.heroImg && (
          <img
            src={project.heroImg}
            alt={project.title}
            className="w-full h-full object-cover blur-[5px] scale-120 opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 z-10">
          <div className="container mx-auto">
            <Link to="/projects" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors">
              <ArrowLeft size={16} /> Back to Projects
            </Link>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-accent text-sm font-semibold tracking-wider uppercase block mb-2">{project.cat}</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white">{project.title}</h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="w-full px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

            {/* Futuristic Bento Gallery */}
            <div className="w-full">
              <h2 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-4">
                Gallery Showcase
                <div className="flex-1 h-[1px] bg-white/10"></div>
              </h2>

              {/* Seamless Edge-to-Edge Wall of Cards (No Whitespace) */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-2 auto-rows-[200px] grid-flow-row-dense overflow-hidden rounded-2xl border border-white/10">
                {project.gallery.map((img, i) => {
                  let spanClass = "col-span-1 row-span-1";

                  // Tetris-like packing for 4 columns
                  if (i === 0) spanClass = "col-span-2 row-span-2"; // Hero
                  else if (i === 1) spanClass = "col-span-2 row-span-1";
                  else if (i % 5 === 0) spanClass = "col-span-2 row-span-2";
                  else if (i % 3 === 0) spanClass = "col-span-2 row-span-1";
                  else if (i % 2 === 0) spanClass = "col-span-1 row-span-2";

                  return (
                    <TiltCard key={i} className={spanClass} onClick={() => setSelectedIndex(i)}>
                      <motion.img
                        layoutId={`lightbox-image-${img}`}
                        src={img}
                        alt={`${project.title} view ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                        loading="lazy"
                      />
                    </TiltCard>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="py-16 bg-gradient-to-t from-black to-[#050505] text-center border-t border-white/5">
        <div className="w-full px-4">
          <h2 className="text-2xl md:text-4xl font-heading font-bold text-white mb-6">Ready to start your project?</h2>
          <Link to="/contact" className="px-8 py-4 bg-accent text-white rounded-full font-bold hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 inline-block uppercase tracking-wider text-xs">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-10"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-[110]"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={24} />
            </button>

            {/* Left Nav */}
            <button
              className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(prev => prev === 0 ? project.gallery.length - 1 : prev - 1);
              }}
            >
              <ChevronLeft size={32} />
            </button>

            {/* Right Nav */}
            <button
              className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(prev => prev === project.gallery.length - 1 ? 0 : prev + 1);
              }}
            >
              <ChevronRight size={32} />
            </button>

            <motion.img
              key={`lightbox-img-${selectedIndex}`}
              layoutId={`lightbox-image-${project.gallery[selectedIndex]}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              src={project.gallery[selectedIndex]}
              alt="Expanded view"
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking the image itself
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
