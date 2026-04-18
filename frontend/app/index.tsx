import React, { useEffect } from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing, 
  runOnJS 
} from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from '@/hooks/useColorScheme';
import Colors from '@/constants/Colors';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const colorScheme = (useColorScheme() ?? 'dark') as 'light' | 'dark';
  const theme = Colors[colorScheme];

  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  const checkAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const onboardingCompleted = await AsyncStorage.getItem('onboardingCompleted');

      if (token) {
        if (onboardingCompleted === 'true') {
          router.replace('/(tabs)/dashboard');
        } else {
          router.replace('/(onboarding)/setup');
        }
      } else {
        router.replace('/(auth)/login');
      }
    } catch (error) {
      router.replace('/(auth)/login');
    }
  };

  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: 1000,
      easing: Easing.out(Easing.exp),
    });
    scale.value = withTiming(1, {
      duration: 1500,
      easing: Easing.out(Easing.back(1.5)),
    }, () => {
      // Delay for a total of 2 seconds before logic
      setTimeout(() => {
        runOnJS(checkAuth)();
      }, 500);
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View style={animatedStyle}>
        <Image 
          source={require('../assets/images/logo_expenzo.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.6,
    height: width * 0.6,
  },
});
