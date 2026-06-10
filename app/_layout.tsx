import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { supabase } from '../lib/supabase';

export default function RootLayout() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = setTimeout(async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.replace('/(tabs)');
      } else {
        router.replace('/login');
      }
      setLoading(false);
    }, 500);

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          router.replace('/(tabs)');
        } else {
          router.replace('/login');
        }
      }
    );

    return () => {
      clearTimeout(init);
      subscription.unsubscribe();
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      {loading ? (
        <View style={styles.splash}>
          <Text style={styles.logo}>🛡 CyberHub</Text>
          <Text style={styles.sub}>THREAT INTELLIGENCE PLATFORM</Text>
          <ActivityIndicator size="large" color="#1f6feb" style={styles.spinner} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1117',
  },
  splash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0D1117',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    fontSize: 28,
    color: '#e6edf3',
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  sub: {
    fontSize: 10,
    color: '#484f58',
    letterSpacing: 3,
    marginBottom: 40,
  },
  spinner: {
    marginTop: 8,
  },
});