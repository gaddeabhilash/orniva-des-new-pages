import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSanityData } from '../hooks/useSanityData';
import { EXPLORE_DESIGNS_QUERY } from '../lib/queries';
import { resolveImageUrl } from '../lib/sanity';

const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

// 16 Projects for a 4x4 grid
const FALLBACK_DESIGNS = [
  { id: 1, title: 'Modern Minimalist Villa', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Clean lines and open spaces create a sanctuary of calm.' },
  { id: 2, title: 'Urban Loft Studio', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Industrial aesthetics blended with warm, luxurious textures.' },
  { id: 3, title: 'Serene Bedroom Retreat', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'A perfectly balanced sleep environment focused on comfort.' },
  { id: 4, title: 'Contemporary Kitchen', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Form meets function in this highly efficient culinary space.' },
  { id: 5, title: 'Luxury Bathroom', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Spa-like amenities combined with elegant stone finishes.' },
  { id: 6, title: 'Open Concept Living', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Seamless transitions between living, dining, and cooking areas.' },
  { id: 7, title: 'Executive Home Office', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Designed for focus, productivity, and professional presence.' },
  { id: 8, title: 'Coastal Retreat', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Light, airy interiors reflecting the nearby natural environment.' },
  { id: 9, title: 'Classic Elegance', image: 'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Traditional design principles applied to modern lifestyles.' },
  { id: 10, title: 'Eclectic Mix', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Curated collections of art and furniture with vibrant colors.' },
  { id: 11, title: 'Zen Garden View', image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=80', description: 'Bringing the outdoors in with expansive glass and natural materials.' },
  { id: 12, title: 'Art Deco Revival', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80', description: 'Bold geometric patterns and rich, contrasting color palettes.' },
  { id: 13, title: 'Mid-Century Modern', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Iconic furniture pieces against a backdrop of clean architectural lines.' },
  { id: 14, title: 'Bohemian Sanctuary', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Rich textures, layered patterns, and a collection of global artifacts.' },
  { id: 15, title: 'Industrial Workspace', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Exposed brick and steel elements in a highly creative environment.' },
  { id: 16, title: 'Scandinavian Light', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Maximizing natural light with pale woods and a restrained color palette.' }
];

const InfiniteCard = ({ project, col, row, cellW, cellH, gridW, gridH, dragX, dragY, onClick }) => {
  // Add a slight masonry stagger by offsetting every other column vertically
  const masonryOffset = col % 2 === 1 ? cellH * 0.3 : 0;
  
  const baseX = col * cellW;
  const baseY = row * cellH + masonryOffset;

  // The container is dragged, so its world position is `dragX.get()`.
  // To make the card appear wrapped in the world, its local `x` needs to be calculated dynamically.
  // worldX = wrap(baseX + dragX)
  // localX = worldX - dragX - baseX
  const x = useTransform(() => wrap(-cellW, gridW - cellW, baseX + dragX.get()) - dragX.get() - baseX);
  const y = useTransform(() => wrap(-cellH, gridH - cellH, baseY + dragY.get()) - dragY.get() - baseY);

  return (
    <motion.div
      style={{ x, y, width: cellW, height: cellH, left: baseX, top: baseY }}
      className="absolute p-4"
    >
      <motion.div
        layoutId={`project-container-${project.id}`}
        className="relative w-full h-full rounded-[24px] overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 pointer-events-auto"
        onPointerDown={(e) => {
          // Store start coordinates to differentiate click vs drag
          e.currentTarget.dataset.startX = e.clientX;
          e.currentTarget.dataset.startY = e.clientY;
        }}
        onClick={(e) => {
          // Only trigger click if we haven't dragged significantly
          const startX = parseFloat(e.currentTarget.dataset.startX);
          const startY = parseFloat(e.currentTarget.dataset.startY);
          const dist = Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY);
          if (dist < 10) {
            onClick(project);
          }
        }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <motion.img
          layoutId={`project-image-${project.id}`}
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover pointer-events-none"
        />
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0 bg-black/30 flex items-end p-6 pointer-events-none">
          <h3 className="text-white font-heading text-xl font-medium tracking-wide drop-shadow-md translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            {project.title}
          </h3>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ExploreDesigns = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const containerRef = useRef(null);
  const rawDesigns = useSanityData(EXPLORE_DESIGNS_QUERY, FALLBACK_DESIGNS);
  const projects = (rawDesigns?.length ? rawDesigns : FALLBACK_DESIGNS).map((d) => ({
    ...d,
    image: typeof d.image === 'string' ? d.image : resolveImageUrl(d.image, d.imageUrl || ''),
  }));

  // Motion values to track the global dragging offset
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  useEffect(() => {
    const handleResize = () => setDims({ w: window.innerWidth, h: window.innerHeight });
    handleResize(); // Initial measurement
    
    window.addEventListener('resize', handleResize);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Ensure items buffer offscreen so wrapping is invisible.
  const cellW = dims.w > 0 ? Math.max(dims.w * 0.35, 300) : 350; 
  const cellH = dims.h > 0 ? Math.max(dims.h * 0.45, 400) : 450;
  
  const COLS = 4;
  const ROWS = 4;
  const gridW = COLS * cellW;
  const gridH = ROWS * cellH;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#e6e6e6]">
      <Helmet>
        <title>Explore Designs | Orniva Design Studio</title>
        <meta name="description" content="Explore our interior design archive via an infinite interactive canvas." />
      </Helmet>

      {/* Floating Header */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="bg-[#212121] text-white px-6 py-2.5 rounded-full flex items-center gap-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] pointer-events-auto backdrop-blur-md bg-opacity-90">
          <span className="font-heading font-medium tracking-wide text-[15px]">Orniva Archive</span>
          <div className="w-[1px] h-4 bg-white/20"></div>
          <Link to="/" className="text-white/60 hover:text-white transition-colors text-sm font-medium">
            Back
          </Link>
        </div>
      </div>

      {/* Dragging instructions */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <p className="text-[#111] text-[11px] font-bold tracking-[0.2em] uppercase opacity-40">
          Click and Drag to Explore
        </p>
      </div>

      {/* 
        The main draggable container.
        By placing the cards INSIDE this container, they move with it, 
        and they can still receive pointer events (clicks).
      */}
      <motion.div
        ref={containerRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing z-10"
        style={{ x: dragX, y: dragY }}
        drag
        // Extremely large constraints to allow practically infinite dragging
        dragConstraints={{ top: -100000, left: -100000, right: 100000, bottom: 100000 }}
        dragElastic={0}
        dragTransition={{ bounceStiffness: 100, bounceDamping: 20 }}
      >
        {dims.w > 0 && projects.map((project, index) => {
          const col = index % COLS;
          const row = Math.floor(index / COLS);
          return (
            <InfiniteCard
              key={project.id}
              project={project}
              col={col}
              row={row}
              cellW={cellW}
              cellH={cellH}
              gridW={gridW}
              gridH={gridH}
              dragX={dragX}
              dragY={dragY}
              onClick={setSelectedProject}
            />
          );
        })}
      </motion.div>

      {/* Detail View Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 pointer-events-auto"
              onClick={() => setSelectedProject(null)}
            />
            
            <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
              <motion.div
                layoutId={`project-container-${selectedProject.id}`}
                className="bg-white rounded-[24px] overflow-hidden w-[90vw] max-w-4xl shadow-2xl pointer-events-auto flex flex-col md:flex-row relative"
              >
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white md:text-[#111] md:bg-black/5 hover:bg-black/10 transition-colors z-10"
                >
                  <X size={24} />
                </button>
                
                <motion.div className="w-full md:w-2/3 h-[40vh] md:h-[70vh]">
                  <motion.img
                    layoutId={`project-image-${selectedProject.id}`}
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: 0.2 }}
                  className="w-full md:w-1/3 p-8 flex flex-col justify-center bg-white"
                >
                  <h2 className="text-3xl font-heading font-bold text-[#111] mb-4">
                    {selectedProject.title}
                  </h2>
                  <p className="text-neutral-600 leading-relaxed mb-8">
                    {selectedProject.description}
                  </p>
                  
                  <Link 
                    to="/contact" 
                    className="mt-auto py-3 px-6 bg-[#111] text-white rounded-full text-center font-medium hover:bg-accent transition-colors"
                  >
                    Start Your Project
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExploreDesigns;
