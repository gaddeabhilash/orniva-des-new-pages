import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';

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

  // Data updated from portfolio
  const projectsData = {
    "1": {
      title: 'Mr. Abhi - Vidyanagar',
      cat: 'Residential',
      client: 'Private Client',
      location: 'Vidyanagar, Hyderabad',
      area: '3,200 sq ft',
      duration: '3.5 Months',
      heroImg: 'https://res.cloudinary.com/dbmvjtbqk/image/upload/v1779111279/imresizer-2_rwnmyw.jpg',
      desc: 'A premium, custom-designed residential space tailored to the lifestyle of Mr. Abhi and his family. The project features elegant wall paneling, modular kitchen integration, and a sophisticated study unit. The design showcases our comprehensive end-to-end turnkey services, managing the timeline, vendor selection, and meticulous design execution smoothly.',
      gallery: [
        'https://res.cloudinary.com/dbmvjtbqk/image/upload/v1779111279/imresizer-2_rwnmyw.jpg',
        '/assets/projects/abhi/foyer.png',
        '/assets/projects/abhi/dining.png',
        '/assets/projects/abhi/kitchen.png',
        '/assets/projects/abhi/bedroom.png',
        '/assets/projects/abhi/bedroom_2.png',
        '/assets/projects/abhi/wardrobe.png',
        '/assets/projects/abhi/wardrobe_2.png',
        '/assets/projects/abhi/plan.png'
      ]
    },
    "4": {
      title: 'Premium Modular Kitchen',
      cat: 'Residential',
      client: 'Private Client',
      location: 'Hyderabad',
      area: '300 sq ft',
      duration: '1 Month',
      heroImg: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      desc: 'This modular kitchen is designed with a soothing combination of sage green and creamy white, reflecting elegance, freshness, and functionality. The cabinetry is crafted using HDHMR for durability and longevity, paired with glossy acrylic shutters for a sleek, modern appearance. Wicker baskets add a natural touch while enhancing ventilation for dry storage.',
      gallery: [
        'https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1556911073-a517e052029d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    "5": {
      title: 'Master Bedroom Suite',
      cat: 'Residential',
      client: 'Private Client',
      location: 'Hyderabad',
      area: '400 sq ft',
      duration: '2 Months',
      heroImg: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      desc: 'The detailing of the master bedroom focuses on a luxurious yet balanced composition of the bed and its background wall. The bed background features layered panel detailing, combining wooden textures, fabric padding, and profile lighting for a sophisticated ambiance. Wall grooves and laminate patterns are illustrated with precision to enhance visual depth.',
      gallery: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    "6": {
      title: 'Children\'s Bedroom Design',
      cat: 'Residential',
      client: 'Private Client',
      location: 'Hyderabad',
      area: '350 sq ft',
      duration: '2 Months',
      heroImg: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      desc: 'A lively, imaginative, and functional space tailored to a child’s needs and comfort. The layout is designed to ensure safe circulation, playful aesthetics, and efficient use of space. The color palette features cheerful hues and contrasting tones that stimulate creativity and positivity.',
      gallery: [
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    "7": {
      title: 'Ergonomic Study Unit',
      cat: 'Residential',
      client: 'Private Client',
      location: 'Hyderabad',
      area: '150 sq ft',
      duration: '1 Month',
      heroImg: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      desc: 'The detailing of the study unit highlights a perfect balance between functionality, comfort, and aesthetic design. The design focuses on creating a productive workspace with ample storage and display options. Shelves, drawers, and cabinets are arranged ergonomically.',
      gallery: [
        'https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544413647-14fb81c2be52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    "8": {
      title: 'Pooja Unit Detailing',
      cat: 'Residential',
      client: 'Private Client',
      location: 'Hyderabad',
      area: '100 sq ft',
      duration: '1 Month',
      heroImg: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      desc: 'A timeless design that brings spirituality into everyday living. The 2D detailing of the pooja unit showcases multiple design variations, each reflecting a balance between tradition and modern aesthetics. Each design emphasizes symmetry, simplicity, and the spiritual essence.',
      gallery: [
        'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    "10": {
      title: 'Luxury Living Area',
      cat: 'Residential',
      client: 'Private Client',
      location: 'Hyderabad',
      area: '800 sq ft',
      duration: '1 Months',
      heroImg: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      desc: 'A luxurious living space designed to reflect sophistication and comfort. Every element blends elegance with functionality. Rich textures and refined finishes enhance visual warmth. A seamless balance of space, light, and texture.',
      gallery: [
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    }
  };

  const project = projectsData[id] || projectsData["1"];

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
        <title>{project.title} | Orniva Design Studio</title>
        <meta name="description" content={project.desc.substring(0, 160)} />
      </Helmet>

      {/* Hero Image */}
      <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        <img
          src={project.heroImg}
          alt={project.title}
          className="w-full h-full object-cover blur-[5px] scale-120 opacity-60"
        />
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

            {/* Left: Info */}
            <div className="w-full lg:w-1/4 space-y-6">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl sticky top-24">
                <h3 className="text-lg font-heading font-bold text-white mb-4 border-b border-white/10 pb-3">Project Details</h3>
                <ul className="space-y-3">
                  <li>
                    <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mb-1">Client</span>
                    <span className="text-white text-sm font-medium">{project.client}</span>
                  </li>
                  <li>
                    <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mb-1">Location</span>
                    <span className="text-white text-sm font-medium">{project.location}</span>
                  </li>
                  <li>
                    <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mb-1">Area</span>
                    <span className="text-white text-sm font-medium">{project.area}</span>
                  </li>
                  <li>
                    <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mb-1">Duration</span>
                    <span className="text-white text-sm font-medium">{project.duration}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Description & Futuristic Bento Gallery */}
            <div className="w-full lg:w-3/4">
              <h2 className="text-2xl font-heading font-bold text-white mb-4">The Concept</h2>
              <p className="text-neutral-400 leading-relaxed text-base mb-10 max-w-4xl">
                {project.desc}
              </p>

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