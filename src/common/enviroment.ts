import { cleanEnv, str, ValidatorSpec } from 'envalid';

// Default values are from dev environment
const ENV = cleanEnv(process.env, {
  NEXT_PUBLIC_BASE_URL: str({
    default: 'https://api.dexstar.io/'
  }),
  NEXT_PUBLIC_ENVIRONMENT: str({ default: 'development' }) as ValidatorSpec<
    'development' | 'production' | 'local'
  >
});

export default ENV;
