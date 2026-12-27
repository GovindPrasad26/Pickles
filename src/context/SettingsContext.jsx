import React, { createContext, useContext } from 'react';
import { SAMPLE_SETTINGS } from '../data/sampleData';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const settings = SAMPLE_SETTINGS;

  const getSocialUrl = (platform) => {
    const match = settings?.socialLinks?.find(
      (item) => item.platform?.toLowerCase() === platform.toLowerCase()
    );
    return match?.url || '#';
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        loading: false,
        getSocialUrl,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used inside a SettingsProvider');
  }
  return context;
}
