import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'hp00hf1e';
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';

export default defineConfig({
  name: 'orniva-studio',
  title: 'Orniva Design Studio CMS',
  projectId,
  dataset,
  basePath: '/',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
