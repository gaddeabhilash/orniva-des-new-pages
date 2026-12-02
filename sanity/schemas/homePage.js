export default {
  name: 'homePage',
  title: 'Home Page',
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
    {
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        { name: 'headlineLine1', title: 'Headline Line 1', type: 'string' },
        { name: 'headlineLine2', title: 'Headline Line 2', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        { name: 'primaryCtaText', title: 'Primary CTA Text', type: 'string' },
        { name: 'secondaryCtaText', title: 'Secondary CTA Text', type: 'string' },
        { name: 'backgroundImage', title: 'Background Image Upload', type: 'image', options: { hotspot: true } },
        { name: 'backgroundImageUrl', title: 'Background Image URL (Fallback)', type: 'url' },
        { name: 'backgroundAlt', title: 'Background Image Alt', type: 'string' },
      ],
    },
    {
      name: 'expertise',
      title: 'Expertise (What We Do)',
      type: 'object',
      fields: [
        { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
        { name: 'headingLine1', title: 'Heading Line 1', type: 'string' },
        { name: 'headingLine2', title: 'Heading Line 2', type: 'string' },
        {
          name: 'items',
          title: 'Expertise Cards',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'desc', title: 'Description', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'whyUs',
      title: 'Why Us Section',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'offerLabel', title: 'Offer Label', type: 'string' },
        { name: 'offerText', title: 'Offer Text', type: 'text' },
        {
          name: 'props',
          title: 'Value Propositions',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'desc', title: 'Description', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'promises',
      title: 'Orniva Promises Section',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'ctaText', title: 'CTA Text', type: 'string' },
        {
          name: 'items',
          title: 'Promise Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'desc', title: 'Description', type: 'text' },
              ],
            },
          ],
        },
        {
          name: 'images',
          title: 'Circular Showcase Images (3)',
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
      ],
    },
    {
      name: 'process',
      title: 'Process (How We Work)',
      type: 'object',
      fields: [
        { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
        { name: 'headingLine1', title: 'Heading Line 1', type: 'string' },
        { name: 'headingLine2', title: 'Heading Line 2', type: 'string' },
        {
          name: 'steps',
          title: 'Steps',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'desc', title: 'Description', type: 'text' },
                { name: 'iconName', title: 'Icon Name (MessageSquare | Layers | Palette | Hammer | Sparkles)', type: 'string' },
                { name: 'image', title: 'Image Upload', type: 'image', options: { hotspot: true } },
                { name: 'imageUrl', title: 'Image URL (Fallback)', type: 'url' },
                { name: 'deliverables', title: 'Deliverables', type: 'array', of: [{ type: 'string' }] },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'clientPortal',
      title: 'Client Portal Promotion',
      type: 'object',
      fields: [
        { name: 'badge', title: 'Badge', type: 'string' },
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        { name: 'ctaText', title: 'CTA Text', type: 'string' },
        {
          name: 'features',
          title: 'Feature List',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'desc', title: 'Description', type: 'text' },
              ],
            },
          ],
        },
        { name: 'currentProjectTitle', title: 'Mockup Current Project Title', type: 'string' },
        { name: 'progressPercent', title: 'Mockup Progress Percent', type: 'number' },
        { name: 'milestoneLabel', title: 'Mockup Milestone Label', type: 'string' },
        { name: 'milestoneStatus', title: 'Mockup Milestone Status', type: 'string' },
        { name: 'renderImage', title: 'Mockup Render Image Upload', type: 'image', options: { hotspot: true } },
        { name: 'renderImageUrl', title: 'Mockup Render Image URL (Fallback)', type: 'url' },
        { name: 'renderAlt', title: 'Mockup Render Alt', type: 'string' },
      ],
    },
    {
      name: 'philosophy',
      title: 'Philosophy Section',
      type: 'object',
      fields: [
        { name: 'badge', title: 'Badge', type: 'string' },
        { name: 'headingLine1', title: 'Heading Line 1', type: 'string' },
        { name: 'headingLine2', title: 'Heading Line 2', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        {
          name: 'items',
          title: 'Philosophy Cards',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'num', title: 'Number', type: 'string' },
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'desc', title: 'Description', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'collaborators',
      title: 'Collaborators',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'contactSection',
      title: 'Contact Section (Start a Project)',
      type: 'object',
      fields: [
        { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        {
          name: 'projectTypes',
          title: 'Project Type Options',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'value', title: 'Value', type: 'string' },
                { name: 'label', title: 'Label', type: 'string' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'faq',
      title: 'FAQ Section',
      type: 'object',
      fields: [
        { name: 'badge', title: 'Badge', type: 'string' },
        { name: 'headingLine1', title: 'Heading Line 1', type: 'string' },
        { name: 'headingLine2', title: 'Heading Line 2', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        {
          name: 'items',
          title: 'Questions & Answers',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'q', title: 'Question', type: 'string' },
                { name: 'a', title: 'Answer', type: 'text' },
              ],
            },
          ],
        },
        { name: 'ctaPrompt', title: 'Bottom CTA Prompt', type: 'string' },
        { name: 'ctaText', title: 'Bottom CTA Button Text', type: 'string' },
      ],
    },
    {
      name: 'shaderSection',
      title: 'WebGL Shader Section',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        { name: 'ctaText', title: 'CTA Text', type: 'string' },
      ],
    },
  ],
};
