export default {
  name: 'service',
  title: 'Services',
  type: 'document',
  fields: [
    { name: 'id', title: 'Service Number / ID', type: 'number' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'desc', title: 'Description', type: 'text' },
    { name: 'img', title: 'Image Upload', type: 'image', options: { hotspot: true } },
    { name: 'imgUrl', title: 'Image URL (Fallback / External)', type: 'url' },
    {
      name: 'features',
      title: "What's Included",
      type: 'array',
      of: [{ type: 'string' }],
    },
  ],
};
