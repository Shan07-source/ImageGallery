import React from 'react';
import { StatusBar, LogBox, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { ApolloProvider } from '@apollo/client';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { apolloClient } from '@api/apollo/client';
import { store, persistor } from '@store/index';
import RootNavigator from '@navigation/RootNavigator';
import LoadingSpinner from '@components/common/LoadingSpinner/LoadingSpinner';
import { colors } from '@theme/colors';

/**
 * Suppress known non-critical warnings from third-party libraries in development.
 * Never suppress warnings related to our own code.
 */
if (__DEV__) {
  LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
    'Require cycle:', // Common in RN projects, not a bug
  ]);
}

const App: React.FC = () => (
  <GestureHandlerRootView style={styles.container}>
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <PersistGate
          loading={<LoadingSpinner fullScreen />}
          persistor={persistor}
        >
          <ApolloProvider client={apolloClient}>
            <NavigationContainer>
              <StatusBar
                barStyle="light-content"
                backgroundColor={colors.background}
                translucent={false}
              />
              <RootNavigator />
            </NavigationContainer>
          </ApolloProvider>
        </PersistGate>
      </ReduxProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
