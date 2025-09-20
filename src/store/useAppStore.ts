import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppSettings {
  language: 'en' | 'si' | 'ta';
  textSize: 'small' | 'medium' | 'large';
  highContrast: boolean;
  useBiometrics: boolean;
}

interface AppState {
  settings: AppSettings;
  isLoading: boolean;
  error: string | null;
  isRegistered: boolean;
  isEmergencyMode: boolean;
  updateSettings: (settings: Partial<AppSettings>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  setRegistered: (registered: boolean) => void;
  setEmergencyMode: (emergency: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      settings: {
        language: 'en',
        textSize: 'medium',
        highContrast: false,
        useBiometrics: false
      },
      isLoading: false,
      error: null,
      isRegistered: !!localStorage.getItem('userProfile'),
      isEmergencyMode: false,
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings }
        })),
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
      setRegistered: (registered) => set({ isRegistered: registered }),
      setEmergencyMode: (emergency) => set({ isEmergencyMode: emergency })
    }),
    {
      name: 'saha-hub-settings'
    }
  )
);