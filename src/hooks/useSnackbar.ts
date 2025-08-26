import { createContext, useContext } from 'react'

export type SnackbarState = {
  title: string;
  description: string;
  open: boolean;
};

export type SnackbarContextType = {
  showSnackbar: (title: string, description: string) => void;
};

export const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) throw new Error('useSnackbar must be used within SnackbarProvider');
  return context;
};