export default {
  name: 'calculatorPage',
  title: 'Cost Calculator Page',
  type: 'document',
  fields: [
    { name: 'heroHeadingLine1', title: 'Hero Heading Line 1', type: 'string' },
    { name: 'heroHeadingLine2', title: 'Hero Heading Line 2', type: 'string' },
    { name: 'heroSubtitle', title: 'Hero Subtitle', type: 'text' },
    { name: 'heroCtaText', title: 'Hero CTA Text', type: 'string' },
    { name: 'heroImage', title: 'Hero Image Upload', type: 'image', options: { hotspot: true } },
    { name: 'heroImageUrl', title: 'Hero Image URL (Fallback)', type: 'url' },
    { name: 'formHeading', title: 'Form Heading', type: 'string' },
    { name: 'formSubtitle', title: 'Form Subtitle', type: 'text' },
    {
      name: 'pricingRates',
      title: 'Pricing Rates (per Sq Ft)',
      type: 'object',
      fields: [
        {
          name: 'Residential',
          title: 'Residential',
          type: 'object',
          fields: [
            { name: 'essential', title: 'Essential', type: 'number' },
            { name: 'premium', title: 'Premium', type: 'number' },
            { name: 'luxury', title: 'Luxury', type: 'number' },
          ],
        },
        {
          name: 'Commercial',
          title: 'Commercial',
          type: 'object',
          fields: [
            { name: 'essential', title: 'Essential', type: 'number' },
            { name: 'premium', title: 'Premium', type: 'number' },
            { name: 'luxury', title: 'Luxury', type: 'number' },
          ],
        },
        {
          name: 'Office',
          title: 'Office',
          type: 'object',
          fields: [
            { name: 'essential', title: 'Essential', type: 'number' },
            { name: 'premium', title: 'Premium', type: 'number' },
            { name: 'luxury', title: 'Luxury', type: 'number' },
          ],
        },
        {
          name: 'Hospitality',
          title: 'Hospitality',
          type: 'object',
          fields: [
            { name: 'essential', title: 'Essential', type: 'number' },
            { name: 'premium', title: 'Premium', type: 'number' },
            { name: 'luxury', title: 'Luxury', type: 'number' },
          ],
        },
      ],
    },
    {
      name: 'includedItems',
      title: "What's Included List",
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'testimonial',
      title: 'Client Testimonial',
      type: 'object',
      fields: [
        { name: 'quote', title: 'Quote', type: 'text' },
        { name: 'authorName', title: 'Author Name', type: 'string' },
        { name: 'authorRole', title: 'Author Role', type: 'string' },
        { name: 'avatarImage', title: 'Avatar Image Upload', type: 'image', options: { hotspot: true } },
      ],
    },
  ],
};
