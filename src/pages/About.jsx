import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSanityData } from '../hooks/useSanityData';
import { ABOUT_PAGE_QUERY } from '../lib/queries';
import { resolveImageUrl } from '../lib/sanity';

const FALLBACK_ABOUT = {
  seo: {
    title: 'About Us | Orniva Design Studio',
    description: 'Founded in 2026, Orniva Design Studio is a forward-thinking agency dedicated to transforming how people experience interior environments.',
  },
  heroTitle: 'We build spaces',
  heroHighlight: 'purpose.',
  heroDescription: 'Founded in 2026, Orniva Design Studio is a forward-thinking agency dedicated to transforming how people experience interior environments with modern innovation and timeless elegance.',
  marqueeImages: [
    { imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Interior design project showcase 1 by Orniva Design Studio' },
    { imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Interior design project showcase 2 by Orniva Design Studio' },
    { imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Interior design project showcase 3 by Orniva Design Studio' },
    { imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Interior design project showcase 4 by Orniva Design Studio' },
    { imageUrl: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Interior design project showcase 5 by Orniva Design Studio' },
    { imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Interior design project showcase 6 by Orniva Design Studio' },
  ],
  mission: {
    eyebrow: 'Our Mission',
    heading: 'Elevating everyday living through thoughtful design.',
    description: "We believe that good design is not just about aesthetics; it's about creating spaces that function seamlessly and evoke the right emotions. Our mission is to democratize luxury by providing highly personalized, thoughtful design solutions that significantly improve our clients' quality of life.",
  },
  vision: {
    eyebrow: 'Our Vision',
    heading: 'To be the global standard for modern luxury interiors.',
    description: 'We envision a world where every space tells a story. We aim to continually push the boundaries of interior architecture, integrating sustainable practices and innovative technologies to create timeless environments that endure for generations.',
  },
  stats: [
    { num: '24/7', label: 'Support' },
    { num: '100%', label: 'Commitment' },
    { num: 'Modern', label: 'Aesthetics' },
    { num: 'Premium', label: 'Quality' },
  ],
  teamHeading: "together, we've achieved",
  teamHighlight: 'great things.',
  teamDescription: 'At Orniva, we foster strong partnerships to deliver exceptional results. We work closely with our clients to understand their unique needs and deliver tailored solutions.',
  ctaHeading: 'Want to work with us?',
  ctaButtonText: 'Get in Touch',
};

const About = () => {
  const data = useSanityData(ABOUT_PAGE_QUERY, FALLBACK_ABOUT);
  const seoTitle = data?.seo?.title || FALLBACK_ABOUT.seo.title;
  const seoDesc = data?.seo?.description || FALLBACK_ABOUT.seo.description;
  const marqueeImages = (data?.marqueeImages?.length ? data.marqueeImages : FALLBACK_ABOUT.marqueeImages).map((item, i) => ({
    src: resolveImageUrl(item?.image, item?.imageUrl || FALLBACK_ABOUT.marqueeImages[i % FALLBACK_ABOUT.marqueeImages.length].imageUrl),
    alt: item?.alt || `Interior design project showcase ${i + 1} by Orniva Design Studio`,
  }));
  const mission = { ...FALLBACK_ABOUT.mission, ...(data?.mission || {}) };
  const vision = { ...FALLBACK_ABOUT.vision, ...(data?.vision || {}) };
  const stats = data?.stats?.length ? data.stats : FALLBACK_ABOUT.stats;

  return (
    <div className="bg-white">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
      </Helmet>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-bold text-primary mb-6"
          >
            {data?.heroTitle || FALLBACK_ABOUT.heroTitle}<br/>with <span className="text-accent italic font-light">{data?.heroHighlight || FALLBACK_ABOUT.heroHighlight}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-xl text-neutral-600 leading-relaxed"
          >
            {data?.heroDescription || FALLBACK_ABOUT.heroDescription}
          </motion.p>
        </div>
      </section>

      {/* Rolling Projects Marquee */}
      <section className="py-20 bg-white overflow-hidden relative">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 z-0 opacity-[0.03]" 
             style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '100px 100px' }}>
        </div>

        <div className="relative z-10">
          <div className="flex gap-4 md:gap-8 animate-marquee whitespace-nowrap">
            <div className="flex gap-4 md:gap-8 min-w-full shrink-0 items-center">
              {marqueeImages.map((img, i) => (
                <div key={i} className={`shrink-0 rounded-2xl overflow-hidden shadow-xl ${i % 2 === 0 ? 'w-[300px] h-[400px]' : 'w-[450px] h-[320px]'}`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                  />
                </div>
              ))}
            </div>
            {/* Duplicate for infinite effect */}
            <div className="flex gap-4 md:gap-8 min-w-full shrink-0 items-center">
              {marqueeImages.map((img, i) => (
                <div key={i} className={`shrink-0 rounded-2xl overflow-hidden shadow-xl ${i % 2 === 0 ? 'w-[300px] h-[400px]' : 'w-[450px] h-[320px]'}`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          /* Faster on tablet */
          @media (max-width: 1024px) {
            .animate-marquee {
              animation-duration: 20s;
            }
          }
          /* Even faster on mobile */
          @media (max-width: 768px) {
            .animate-marquee {
              animation-duration: 12s;
            }
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}} />
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="w-full md:w-1/2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">{mission.eyebrow}</h2>
              <h3 className="text-3xl font-heading font-bold text-primary mb-6">{mission.heading}</h3>
              <p className="text-neutral-600 leading-relaxed">
                {mission.description}
              </p>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">{vision.eyebrow}</h2>
              <h3 className="text-3xl font-heading font-bold text-primary mb-6">{vision.heading}</h3>
              <p className="text-neutral-600 leading-relaxed">
                {vision.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-6xl font-heading font-bold text-accent mb-2 truncate" title={stat.num}>{stat.num}</div>
                <div className="text-xs md:text-sm uppercase tracking-wider text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 bg-white mt-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-24 pt-10">
            <h2 className="text-5xl md:text-7xl font-heading text-primary mb-6">
              {data?.teamHeading || FALLBACK_ABOUT.teamHeading} <span className="text-accent italic font-light">{data?.teamHighlight || FALLBACK_ABOUT.teamHighlight}</span>
            </h2>
            <p className="text-neutral-500 max-w-3xl mx-auto text-lg leading-relaxed">
              {data?.teamDescription || FALLBACK_ABOUT.teamDescription}
            </p>
          </div>


        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-8">{data?.ctaHeading || FALLBACK_ABOUT.ctaHeading}</h2>
        <Link to="/contact" className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-accent transition-colors inline-block">
          {data?.ctaButtonText || FALLBACK_ABOUT.ctaButtonText}
        </Link>
      </section>
    </div>
  );
};

export default About;
