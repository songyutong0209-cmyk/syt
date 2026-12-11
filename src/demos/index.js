import { lazy } from 'react';

// Load only the active project's demo. Each module owns its future state/effects.
export const demoRegistry = {
  repose: lazy(() => import('./repose/index.jsx')),
  'moonlit-mall': lazy(() => import('./moonlit-mall/index.jsx')),
  emocube: lazy(() => import('./emocube/index.jsx')),
  fitparty: lazy(() => import('./fitparty/index.jsx')),
  'music-blind-box': lazy(() => import('./music-blind-box/index.jsx')),
};
