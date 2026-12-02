import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'hp00hf1e',
    dataset: 'production',
  },
  studioHost: 'orniva-studio',
  deployment: {
    appId: 'g2hyczszoqiz06it85ts49rd',
  },
});
