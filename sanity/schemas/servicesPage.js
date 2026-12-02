export default {
  name: 'servicesPage',
  title: 'Services Page',
  type: 'document',
  fields: [
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'title', title: 'Meta Title', type: 'string' },
        { name: 'description', title: 'Meta Description', type: 'text' },
      ],
    },
    { name: 'headerTitle', title: 'Header Title', type: 'string' },
    { name: 'headerDescription', title: 'Header Description', type: 'text' },
    {
      name: 'turnReality',
      title: 'Turn Ideas Into Reality Section',
      type: 'object',
      fields: [
        { name: 'badge', title: 'Badge', type: 'string' },
        { name: 'headingPrefix', title: 'Heading Prefix', type: 'string' },
        { name: 'headingHighlight', title: 'Heading Highlight', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        { name: 'subtitle', title: 'Subtitle', type: 'string' },
        { name: 'ctaText', title: 'CTA Text', type: 'string' },
      ],
    },
  ],
};
