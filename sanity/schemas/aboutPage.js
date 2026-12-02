export default {
  name: 'aboutPage',
  title: 'About Page',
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
    { name: 'heroTitle', title: 'Hero Title', type: 'string' },
    { name: 'heroHighlight', title: 'Hero Highlight Word', type: 'string' },
    { name: 'heroDescription', title: 'Hero Description', type: 'text' },
    {
      name: 'marqueeImages',
      title: 'Marquee Images',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'image', title: 'Image Upload', type: 'image', options: { hotspot: true } },
            { name: 'imageUrl', title: 'Image URL (Fallback)', type: 'url' },
            { name: 'alt', title: 'Alt Text', type: 'string' },
          ],
        },
      ],
    },
    {
      name: 'mission',
      title: 'Our Mission',
      type: 'object',
      fields: [
        { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
      ],
    },
    {
      name: 'vision',
      title: 'Our Vision',
      type: 'object',
      fields: [
        { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
      ],
    },
    {
      name: 'stats',
      title: 'Stats',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'num', title: 'Value', type: 'string' },
            { name: 'label', title: 'Label', type: 'string' },
          ],
        },
      ],
    },
    { name: 'teamHeading', title: 'Team Section Heading', type: 'string' },
    { name: 'teamHighlight', title: 'Team Section Highlight', type: 'string' },
    { name: 'teamDescription', title: 'Team Section Description', type: 'text' },
    { name: 'ctaHeading', title: 'CTA Heading', type: 'string' },
    { name: 'ctaButtonText', title: 'CTA Button Text', type: 'string' },
  ],
};
