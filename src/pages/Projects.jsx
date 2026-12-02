import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSanityData } from '../hooks/useSanityData';
import { PROJECTS_LIST_QUERY, PROJECTS_PAGE_QUERY } from '../lib/queries';
import { resolveImageUrl } from '../lib/sanity';

const FALLBACK_PAGE = {
  seo: {
    title: 'Our Portfolio | Orniva Design Studio',
    description: 'Explore our diverse collection of interior design projects, showcasing our commitment to excellence and innovative spatial solutions.',
  },
  headerTitle: 'Our Portfolio',
  headerDescription: 'Explore our diverse collection of interior design projects, showcasing our commitment to excellence and innovative spatial solutions.',
};

const Projects = () => {
  const [activeCat, setActiveCat] = useState('All');
  const pageData = useSanityData(PROJECTS_PAGE_QUERY, FALLBACK_PAGE);
  const rawProjects = useSanityData(PROJECTS_LIST_QUERY, []);

  const projects = (Array.isArray(rawProjects) ? rawProjects : []).map((p) => ({
    ...p,
    id: p.id || p._id,
    imgUrl: resolveImageUrl(p.heroImg),
  }));

  const derivedCategories = ['All', ...Array.from(new Set(projects.map(p => p.cat).filter(Boolean)))];
  const categories = pageData !== FALLBACK_PAGE && pageData?.categories?.length
    ? pageData.categories
    : derivedCategories;
  const seoTitle = pageData?.seo?.title || FALLBACK_PAGE.seo.title;
  const seoDesc = pageData?.seo?.description || FALLBACK_PAGE.seo.description;
  const headerTitle = pageData?.headerTitle || FALLBACK_PAGE.headerTitle;
  const headerDescription = pageData?.headerDescription || FALLBACK_PAGE.headerDescription;

  const filteredProjects = activeCat === 'All'
    ? projects
    : projects.filter(p => p.cat === activeCat);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
      </Helmet>
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary mb-6">{headerTitle}</h1>
          <p className="text-xl text-neutral-500">{headerDescription}</p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${activeCat === cat
                ? 'bg-primary text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="group"
            >
              <Link to={`/projects/${project.id}`}>
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-4 bg-neutral-100">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100">
                    <span className="text-white bg-accent/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-semibold self-start mb-3">View Project</span>
                  </div>
                  {project.imgUrl && (
                    <img
                      src={project.imgUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transform transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] scale-100 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <span className="text-xs font-medium text-neutral-400 tracking-wider uppercase mb-1 block">{project.cat}</span>
                <h3 className="text-xl font-heading font-semibold text-primary">{project.title}</h3>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
