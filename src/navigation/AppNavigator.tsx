import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GalleryScreen from '@screens/Gallery/GalleryScreen';
import ImageDetailsScreen from '@screens/Details/ImageDetailsScreen';
import type { AppStackParamList } from 'types/navigation.types';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppNavigator: React.FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.surface },
      headerTintColor: colors.textPrimary,
      headerTitleStyle: {
        ...typography.h3,
        color: colors.textPrimary,
      },
      headerShadowVisible: false,
      contentStyle: { backgroundColor: colors.background },
    }}
  >
    <Stack.Screen
      name="Gallery"
      component={GalleryScreen}
      options={{ title: 'Gallery' }}
    />
    <Stack.Screen
      name="ImageDetails"
      component={ImageDetailsScreen}
      options={{ title: 'Details', animation: 'slide_from_right' }}
    />
  </Stack.Navigator>
);

export default AppNavigator;
