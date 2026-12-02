export default {
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'ctaText', title: 'Booking CTA Text', type: 'string' },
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
};
