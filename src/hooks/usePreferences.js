import { useContext } from 'react';
import { PreferencesContext } from '../contexts/preferencesStore';

/**
 * Reads shared language and font-scale preferences; returns null outside provider.
 */
export function usePreferences() {
  return useContext(PreferencesContext);
}
