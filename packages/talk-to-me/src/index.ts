// Import global styles
import './lib/styles/global.css';

// Export components
export { TalkToMe } from './lib/components/talk-to-me';
export { TalkToMeProvider } from './lib/components/talk-to-me-provider';

// Export types
export type {
  TalkToMeConfig,
  TalkToMeContextType,
  TalkToMeProviderProps
} from './lib/types/context';

export type {
  Comment,
  TalkToMeProps
} from './lib/types/component';
