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

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          role: 'SOC Analyst',
        },
      },
    });

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert(
        'Success! 🎉',
        'Account created! Please check your email to verify your account, then login.',
        [{ text: 'Go to Login', onPress: () => router.push('/login') }]
      );
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoArea}>
        <Text style={styles.logo}>🛡 CyberHub</Text>
        <Text style={styles.logoSub}>CREATE YOUR ACCOUNT</Text>
      </View>

      <Text style={styles.label}>FULL NAME</Text>
      <TextInput
        style={styles.input}
        placeholder="Arjun Sharma"
        placeholderTextColor="#484f58"
        value={name}
        onChangeText={setName}
      />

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
        placeholder="Min 8 characters"
        placeholderTextColor="#484f58"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Text style={styles.label}>CONFIRM PASSWORD</Text>
      <TextInput
        style={styles.input}
        placeholder="••••••••"
        placeholderTextColor="#484f58"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSignup}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>SIGN UP →</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/login')}>
        <Text style={styles.switchText}>
          Already have an account? <Text style={styles.link}>Login</Text>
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