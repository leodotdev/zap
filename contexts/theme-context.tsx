import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import { useColorScheme as useDeviceColorScheme, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'system' | 'light' | 'dark';
type ColorScheme = 'light' | 'dark';

interface ThemeContextType {
  themeMode: ThemeMode;
  colorScheme: ColorScheme;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@zap_theme_mode';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const deviceColorScheme = useDeviceColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('dark'); // Default to dark
  const [isLoaded, setIsLoaded] = useState(Platform.OS === 'web'); // Web loads synchronously

  // Load theme preference on mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (stored) {
          setThemeModeState(stored as ThemeMode);
        }
      } catch (error) {
        console.error('Failed to load theme preference:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    if (Platform.OS !== 'web') {
      loadTheme();
    } else {
      // On web, load from localStorage directly for immediate availability
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored) {
          setThemeModeState(stored as ThemeMode);
        }
      } catch (error) {
        console.error('Failed to load theme from localStorage:', error);
      }
    }
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);

    // Save to storage
    if (Platform.OS === 'web') {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch (error) {
        console.error('Failed to save theme to localStorage:', error);
      }
    }

    AsyncStorage.setItem(THEME_STORAGE_KEY, mode).catch(error => {
      console.error('Failed to save theme to AsyncStorage:', error);
    });
  }, []);

  // Compute colorScheme from themeMode and deviceColorScheme
  const colorScheme: ColorScheme = useMemo(() => {
    if (themeMode === 'system') {
      return deviceColorScheme ?? 'dark';
    }
    return themeMode as ColorScheme;
  }, [themeMode, deviceColorScheme]);

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({ themeMode, colorScheme, setThemeMode }),
    [themeMode, colorScheme, setThemeMode]
  );

  // Don't render until theme is loaded to prevent flash (only on native)
  if (!isLoaded) {
    return null;
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
