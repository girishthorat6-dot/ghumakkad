import { GhumakkadCharacter } from './GhumakkadCharacter';

/**
 * Compatibility wrapper preserving existing GhumakkadDada imports.
 */
export function GhumakkadDada({ enableTracking = false, mode, ...props }) {
  const resolvedMode = mode || (enableTracking ? 'cursor' : 'idle');
  return <GhumakkadCharacter mode={resolvedMode} {...props} />;
}
