import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { signup } from '../api/auth';
import { useRouter } from 'expo-router';

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    try {
      await signup(name, email, password);
      Alert.alert('Success', 'User created!');
      router.push('/login');
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.msg || 'Something went wrong');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Signup</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ marginBottom: 10, borderWidth: 1, padding: 10 }} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{ marginBottom: 10, borderWidth: 1, padding: 10 }} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{ marginBottom: 20, borderWidth: 1, padding: 10 }} />
      <Button title="Signup" onPress={handleSignup} />
    </View>
  );
}
