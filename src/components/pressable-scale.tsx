import * as Haptics from 'expo-haptics';
import type { ComponentProps } from 'react';
import { Pressable } from 'react-native';

export function PressableScale({ onPress, style, ...props }: ComponentProps<typeof Pressable>) {
  return (
    <Pressable
      {...props}
      onPress={(event) => { Haptics.selectionAsync().catch(() => undefined); onPress?.(event); }}
      style={(state) => [typeof style === 'function' ? style(state) : style, { opacity: state.pressed ? 0.78 : 1 }]}
    />
  );
}
