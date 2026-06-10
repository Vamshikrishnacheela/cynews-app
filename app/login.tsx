import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text, TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { supabase } from '../lib/supabase';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      Alert.alert('Error', error.message);
    } 
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoArea}>
        <Text style={styles.logo}>🛡 CyberHub</Text>
        <Text style={styles.logoSub}>THREAT INTELLIGENCE PLATFORM</Text>
      </View>

      <Text style={styles.label}>EMAIL</Text>
      <TextInput
        style={styles.input}
        placeholder="analyst@soc.in"
        placeholderTextColor="#484f58"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>PASSWORD</Text>
      <TextInput
        style={styles.input}
        placeholder="••••••••"
        placeholderTextColor="#484f58"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot password?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>LOGIN →</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/signup')}>
        <Text style={styles.switchText}>
          No account? <Text style={styles.link}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1117', padding: 24 },
  logoArea: { alignItems: 'center', marginVertical: 40 },
  logo: { fontSize: 28, color: '#e6edf3', fontWeight: 'bold', letterSpacing: 2 },
  logoSub: { fontSize: 10, color: '#484f58', letterSpacing: 3, marginTop: 4 },
  label: { fontSize: 11, color: '#484f58', letterSpacing: 2, marginBottom: 6, marginTop: 16 },
  input: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 8,
    padding: 14,
    color: '#e6edf3',
    fontSize: 15,
  },
  forgot: { color: '#1f6feb', fontSize: 12, textAlign: 'right', marginTop: 8 },
  button: {
    backgroundColor: '#1f6feb',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: { color: 'white', fontWeight: 'bold', letterSpacing: 2, fontSize: 14 },
  switchText: { color: '#484f58', textAlign: 'center', marginTop: 20, fontSize: 13 },
  link: { color: '#1f6feb' },
});