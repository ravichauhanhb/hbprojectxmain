import { ToastOptions } from 'react-hot-toast';

const defaultToastOptions: any = {
  position: 'top-center',
  duration: 5000,
  style: {
    background: 'var(--background)',
    color: 'var(--foreground)',
    padding: '12px 20px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
  iconTheme: {
    primary: 'var(--primary)',
    secondary: 'white',
  },
  success: {
    iconTheme: {
      primary: '#10B981',
      secondary: 'white',
    },
  },
  error: {
    iconTheme: {
      primary: '#EF4444',
      secondary: 'white',
    },
  },
  loading: {
    iconTheme: {
      primary: '#3B82F6',
      secondary: 'white',
    },
  },
};

export const getToastOptions = (overrides: Partial<ToastOptions> = {}): ToastOptions => ({
  ...defaultToastOptions,
  ...overrides,
  style: {
    ...defaultToastOptions.style,
    ...(overrides.style || {}),
  },
  iconTheme: {
    ...defaultToastOptions.iconTheme,
    ...(overrides.iconTheme || {}),
  },
});

export default getToastOptions;