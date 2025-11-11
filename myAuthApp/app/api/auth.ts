import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
const BASE_URL = process.env.BASE_URL;

// const BASE_URL = 'http://192.168.1.6:5000/api/auth'; // replace with your PC's local IP

export const signup = async (name: string, email: string, password: string) => {
  const res = await axios.post(`${BASE_URL}/signup`, { name, email, password });
  await AsyncStorage.setItem('token', res.data.token); // save JWT
  return res.data;
};

export const login = async (email: string, password: string) => {
  try {
    console.log('📨 Sending login request...');
    const res = await axios.post(`${BASE_URL}/login`, { email, password });
    console.log('✅ Login response:', res.data);

    await AsyncStorage.setItem('token', res.data.token);
    console.log('🔐 Token saved after login:', res.data.token);
    return res.data;
  } catch (err: any) {
    console.log('❌ Login error:', err.response?.data || err.message);
    throw err;
  }
};

export const getProfile = async () => {
  const token = await AsyncStorage.getItem('token');
  const res = await axios.get(`${BASE_URL}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const logout = async () => {
  await AsyncStorage.removeItem('token');
};
