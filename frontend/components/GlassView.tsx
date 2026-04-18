import React from 'react';
import { StyleSheet, ViewProps, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useColorScheme } from '@/hooks/useColorScheme';
import Colors from '@/constants/Colors';

interface GlassViewProps extends ViewProps {
  intensity?: number;
  borderRadius?: number;
}

export const GlassView: React.FC<GlassViewProps> = ({ 
  children, 
  style, 
  intensity = 20, 
  borderRadius = 16,
  ...props 
}) => {
  const colorScheme = (useColorScheme() ?? 'dark') as 'light' | 'dark';
  const theme = Colors[colorScheme];

  return (
    <BlurView
      intensity={intensity}
      tint={colorScheme === 'dark' ? 'dark' : 'light'}
      style={[
        styles.container,
        {
          borderRadius,
          backgroundColor: colorScheme === 'dark' 
            ? 'rgba(30, 30, 30, 0.7)' 
            : 'rgba(255, 255, 255, 0.7)',
          borderColor: theme.border,
        },
        style
      ]}
      {...props}
    >
      {children}
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderWidth: 1,
  },
});
