import { Platform } from 'react-native';

export const colors = {
  canvas: '#F7F8F2', surface: '#FFFFFF', ink: '#0B1711', inkMuted: '#506259',
  field: '#0E6E40', fieldDark: '#082A1B', lime: '#B8FA22', limeSoft: '#EAFBC3',
  line: '#D9E1D7', wash: '#EDF1E8', warning: '#A04B20', danger: '#B42318',
  info: '#1264A3', scrim: 'rgba(7, 19, 13, 0.56)',
} as const;
export const spacing = { x1: 4, x2: 8, x3: 12, x4: 16, x5: 24, x6: 32, x7: 48 } as const;
export const radii = { sm: 10, md: 14, lg: 20, xl: 28 } as const;
export const type = {
  regular: Platform.select({ ios: 'System', android: 'sans-serif', default: 'system-ui' }),
  medium: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'system-ui' }),
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace' }),
} as const;
export const shadow = { shadowColor: '#092016', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.09, shadowRadius: 20, elevation: 4 } as const;
