import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

// Auth Stack
export type AuthStackParamList = {
  Register: undefined;
};

// App Stack
export type AppStackParamList = {
  Gallery: undefined;
  ImageDetails: { photoId: string };
};

// Root Navigator
export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

// Typed navigation/route props
export type GalleryNavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'Gallery'
>;
export type ImageDetailsRouteProp = RouteProp<
  AppStackParamList,
  'ImageDetails'
>;
export type ImageDetailsNavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'ImageDetails'
>;

export type RegisterNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Register'
>;
