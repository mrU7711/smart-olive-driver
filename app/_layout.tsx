import { Stack } from 'expo-router';
import { AuthProvider } from '@/context/AuthContext';
import { OffersProvider } from '@/context/OffersContext';
import { TransportProvider } from '@/context/TransportContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemeProvider, DarkTheme, DefaultTheme } from '@react-navigation/native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <OffersProvider>
          <TransportProvider>
            <Stack>
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="login" options={{ headerShown: false }} />
              <Stack.Screen name="offers/index" options={{ title: 'Available Offers' }} />
              <Stack.Screen name="offers/[id]" options={{ title: 'Offer Details' }} />
              <Stack.Screen name="transport/dashboard" options={{ title: 'Transport Dashboard' }} />
              <Stack.Screen name="transport/navigate" options={{ title: 'Navigation' }} />
              <Stack.Screen name="transport/load" options={{ title: 'Loading...' }} />
              <Stack.Screen name="transport/summary" options={{ title: 'Trip Summary', headerShown: false }} />
            </Stack>
          </TransportProvider>
        </OffersProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
