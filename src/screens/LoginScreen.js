import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

import { login } from '../services/authService';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');

  async function handleLogin() {
    try {
      await login(username, password);
      navigation.replace('Tabs');
    } catch {
      Alert.alert('Erro', 'Usuário ou senha inválidos');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>💰</Text>

      <Text style={styles.title}>
        MyCurrency
      </Text>

      <Text style={styles.subtitle}>
        Acompanhe o mercado cripto
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Usuário"
        placeholderTextColor="#999"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#999"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>
          Entrar
        </Text>
      </TouchableOpacity>

      <Text style={styles.link}>
        Esqueci minha senha
      </Text>

      <Text style={styles.link}>
        Criar conta
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071A2F',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    fontSize: 60,
    textAlign: 'center',
  },

  title: {
    color: '#FFF',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },

  subtitle: {
    color: '#AAA',
    textAlign: 'center',
    marginBottom: 40,
  },

  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#4F8EF7',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  link: {
    color: '#4F8EF7',
    textAlign: 'center',
    marginTop: 15,
  },
});