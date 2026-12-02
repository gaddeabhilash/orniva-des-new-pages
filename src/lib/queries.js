export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  brandName,
  brandSubtext,
  navLinks,
  navCtaText,
  whatsappUrl,
  calBookingUrl,
  clientPortalUrl,
  socialLinks,
  contactInfo,
  footerLinks
}`;

export const HOME_PAGE_QUERY = `*[_type == "homePage"][0]{
  seo,
  hero,
  expertise,
  whyUs,
  promises,
  process,
  clientPortal,
  philosophy,
  collaborators,
  contactSection,
  faq,
  shaderSection
}`;

export const PROJECTS_PAGE_QUERY = `*[_type == "projectsPage"][0]{
  seo,
  headerTitle,
  headerDescription,
  categories
}`;

export const PROJECTS_LIST_QUERY = `*[_type == "project"] | order(order asc){
  _id,
  "id": coalesce(id, _id),
  order,
  title,
  cat,
  heroImg
}`;

export const PROJECT_DETAIL_QUERY = `*[_type == "project" && (id == $id || _id == $id)][0]{
  _id,
  "id": coalesce(id, _id),
  order,
  title,
  cat,
  heroImg,
  gallery
}`;

export const EXPLORE_DESIGNS_QUERY = `*[_type == "exploreDesign"] | order(id asc){
  id,
  title,
  image,
  imageUrl,
  description
}`;

export const SERVICES_PAGE_QUERY = `*[_type == "servicesPage"][0]{
  seo,
  headerTitle,
  headerDescription,
  turnReality
}`;

export const SERVICES_LIST_QUERY = `*[_type == "service"] | order(id asc){
  id,
  title,
  desc,
  img,
  imgUrl,
  features
}`;

export const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]{
  seo,
  heroTitle,
  heroHighlight,
  heroDescription,
  marqueeImages,
  mission,
  vision,
  stats,
  teamHeading,
  teamHighlight,
  teamDescription,
  ctaHeading,
  ctaButtonText
}`;

export const CALCULATOR_PAGE_QUERY = `*[_type == "calculatorPage"][0]{
  heroHeadingLine1,
  heroHeadingLine2,
  heroSubtitle,
  heroCtaText,
  heroImage,
  heroImageUrl,
  formHeading,
  formSubtitle,
  pricingRates,
  includedItems,
  testimonial
}`;

export const CONTACT_PAGE_QUERY = `*[_type == "contactPage"][0]{
  heading,
  description,
  ctaText,
  projectTypes
}`;
