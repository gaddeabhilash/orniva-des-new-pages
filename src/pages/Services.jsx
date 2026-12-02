import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSanityData } from '../hooks/useSanityData';
import { SERVICES_LIST_QUERY, SERVICES_PAGE_QUERY, SITE_SETTINGS_QUERY } from '../lib/queries';
import { SITE_SETTINGS_FALLBACK } from '../lib/fallbacks';
import { resolveImageUrl } from '../lib/sanity';

const FALLBACK_SERVICES = [
  {
    id: 1,
    title: 'End to End Interiors',
    desc: 'Complete turnkey interior solutions—from conceptual design and 3D visualization to material sourcing and final on-site execution.',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Concept Design & 3D Renders', 'Modular Kitchens & Wardrobes', 'Material Sourcing & Procurement', 'Lighting & Ceiling Layouts', 'Turnkey Project Execution']
  },
  {
    id: 2,
    title: 'Commercial & Workspace',
    desc: 'Strategic interior solutions that boost productivity, align with your brand identity, and impress your clients.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Brand Integration', 'Ergonomic Workspaces', 'Retail Store Design', 'Hospitality Concepts', 'Acoustic Planning']
  },
  {
    id: 3,
    title: 'Bespoke Furnishing',
    desc: 'Tailor-made furniture and millwork designed specifically for your space, ensuring a perfect fit and unique style.',
    img: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Custom Cabinetry', 'Upholstery Design', 'Unique Art Curation', 'Window Treatments', 'Styling & Decor']
  }
];

const FALLBACK_SERVICES_PAGE = {
  seo: {
    title: 'Services | Orniva Design Studio',
    description: 'Comprehensive end-to-end interiors, commercial workspace, and bespoke furnishing solutions tailored to meet the unique demands of your space.',
  },
  headerTitle: 'Our Services',
  headerDescription: 'Comprehensive design solutions tailored to meet the unique demands of your space, lifestyle, and business.',
  turnReality: {
    badge: 'On-Time Delivery',
    headingPrefix: 'Turn Ideas',
    headingHighlight: 'Reality.',
    description: 'Got a vision for your space? We help you visualize, design, and execute with our expert floor planning, 3D visualizations, material curation, and complete turnkey interior solutions.',
    subtitle: "Ready to bring your dream home to life? Let's design together!",
    ctaText: 'Get a Free Consultation Call',
  },
};

const Services = () => {
  const pageData = useSanityData(SERVICES_PAGE_QUERY, FALLBACK_SERVICES_PAGE);
  const rawServices = useSanityData(SERVICES_LIST_QUERY, FALLBACK_SERVICES);
  const siteSettings = useSanityData(SITE_SETTINGS_QUERY, SITE_SETTINGS_FALLBACK);

  const services = (rawServices?.length ? rawServices : FALLBACK_SERVICES).map((s) => ({
    ...s,
    imgUrl: typeof s.img === 'string' ? s.img : resolveImageUrl(s.img, s.imgUrl || ''),
  }));
  const seoTitle = pageData?.seo?.title || FALLBACK_SERVICES_PAGE.seo.title;
  const seoDesc = pageData?.seo?.description || FALLBACK_SERVICES_PAGE.seo.description;
  const headerTitle = pageData?.headerTitle || FALLBACK_SERVICES_PAGE.headerTitle;
  const headerDescription = pageData?.headerDescription || FALLBACK_SERVICES_PAGE.headerDescription;
  const turnReality = { ...FALLBACK_SERVICES_PAGE.turnReality, ...(pageData?.turnReality || {}) };
  const calBookingUrl = siteSettings?.calBookingUrl || SITE_SETTINGS_FALLBACK.calBookingUrl;

  return (
    <div className="pt-32 pb-24 bg-white">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
      </Helmet>
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary mb-6">{headerTitle}</h1>
          <p className="text-xl text-neutral-500">{headerDescription}</p>
        </motion.div>

        {/* Services List */}
        <div className="space-y-32">
          {services.map((service, index) => (
            <div key={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''} group`}>
              
              {/* Image */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2"
              >
                <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3]">
                  <img 
                    src={service.imgUrl} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-[1.04] transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)]" 
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
              </motion.div>

              {/* Content */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full lg:w-1/2 lg:px-8"
              >
                <div className="w-16 h-16 bg-secondary text-accent rounded-full flex items-center justify-center mb-6">
                  <span className="font-heading font-bold text-2xl">0{service.id}</span>
                </div>
                <h2 className="text-4xl font-heading font-bold text-primary mb-6">{service.title}</h2>
                <p className="text-lg text-neutral-600 leading-relaxed mb-8">{service.desc}</p>
                
                <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 border-b border-neutral-200 pb-2">What's Included</h4>
                <ul className="space-y-3 mb-10">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-neutral-600">
                      <Check size={18} className="text-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/contact" 
                  className="relative overflow-hidden inline-block px-8 py-4 bg-primary text-white rounded-full font-medium transition-all duration-500 hover:shadow-[0_0_25px_rgba(17,17,17,0.15)] hover:scale-[1.02] group/btn w-full sm:w-auto text-center"
                >
                  <span className="relative z-10">Discuss your project</span>
                  <span className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></span>
                </Link>
              </motion.div>
            </div>
          ))}
        </div>

      </div>

      {/* Turn Ideas Into Reality Section */}
      <section 
        className="mt-32 py-24 border-t border-b border-neutral-100 bg-[#FAF9F6]/20 relative overflow-hidden"
        style={{ 
          backgroundImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.03) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}
      >
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center px-6 py-2 bg-white border border-neutral-200/80 rounded-full text-xs font-bold text-primary shadow-[0_4px_20px_rgba(0,0,0,0.02)] uppercase tracking-widest">
              {turnReality.badge}
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-5xl md:text-7xl font-heading font-extrabold text-[#111] tracking-tighter leading-[1.08] mb-6 max-w-4xl mx-auto">
            {turnReality.headingPrefix} <br className="sm:hidden" /> Into <span className="text-accent">{turnReality.headingHighlight}</span>
          </h2>

          {/* Paragraph */}
          <p className="text-neutral-500 text-xs sm:text-sm md:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed mb-6 font-light">
            {turnReality.description}
          </p>

          {/* Subtitle */}
          <p className="text-[#111] font-heading font-bold text-sm sm:text-base md:text-lg mb-10">
            {turnReality.subtitle}
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <a 
              href={calBookingUrl} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent/90 text-primary text-sm font-semibold rounded-full transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-accent/15 group"
            >
              {turnReality.ctaText}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
