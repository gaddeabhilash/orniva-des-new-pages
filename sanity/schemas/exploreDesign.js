export default {
  name: 'exploreDesign',
  title: 'Explore Designs (Archive)',
  type: 'document',
  fields: [
    { name: 'id', title: 'Design ID', type: 'number' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'image', title: 'Image Upload', type: 'image', options: { hotspot: true } },
    { name: 'imageUrl', title: 'Image URL (Fallback / External)', type: 'url' },
    { name: 'description', title: 'Description', type: 'text' },
  ],
};
