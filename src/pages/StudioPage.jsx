import { Studio } from 'sanity';
import config from '../../sanity.config';

const embeddedConfig = {
  ...config,
  basePath: '/studio',
};

const StudioPage = () => {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <Studio config={embeddedConfig} />
    </div>
  );
};

export default StudioPage;
