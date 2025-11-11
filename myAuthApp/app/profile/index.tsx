import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Button, Text, View } from 'react-native';
import { getProfile, logout } from '../api/auth';

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

useEffect(() => {
  const fetchUser = async () => {
    try {
      const data = await getProfile();
      console.log('👤 Fetched user profile:', data);
      setUser({ name: data.name, email: data.email }); // ✅ pick the fields you need
    } catch (err: any) {
      Alert.alert('Error', 'You are not logged in');
      router.push('/login');
    }
  };
  fetchUser();
}, []);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

 if (!user) return <Text>Loading profile...</Text>;


  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Welcome, {user.name}</Text>
      <Text>Email: {user.email}</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}
