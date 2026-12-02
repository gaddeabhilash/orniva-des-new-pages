import { MultiImageGalleryInput } from '../components/MultiImageGalleryInput';

export default {
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'order', title: 'Order', type: 'number' },
    { name: 'id', title: 'Project ID', type: 'string' },
    { name: 'cat', title: 'Category', type: 'string' },
    { name: 'heroImg', title: 'Hero Image', type: 'image', options: { hotspot: true } },
    {
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      options: {
        layout: 'grid',
      },
      components: {
        input: MultiImageGalleryInput,
      },
      of: [{ type: 'image', options: { hotspot: true } }],
    },
  ],
};
