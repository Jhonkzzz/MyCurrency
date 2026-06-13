import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';

import CurrencyCard from '../components/CurrencyCard';
import { getCurrencies } from '../services/currencyService';

export default function HomeScreen({ navigation }) {
  const [currencies, setCurrencies] = useState([]);

  useEffect(() => {
    loadCurrencies();
  }, []);

  async function loadCurrencies() {
    const data = await getCurrencies();
    setCurrencies(Object.values(data));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        MyCurrency
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Buscar moeda"
        placeholderTextColor="#999"
      />

      <Text style={styles.section}>
        Principais Cotações
      </Text>

      <FlatList
        data={currencies}
        keyExtractor={(item) => item.code}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: 'space-between',
        }}
        renderItem={({ item }) => (
          <CurrencyCard
            data={item}
            onPress={() =>
              navigation.navigate(
                'Details',
                { currency: item }
              )
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071A2F',
    padding: 20,
  },

  header: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
  },

  search: {
    backgroundColor: '#15233D',
    color: '#FFF',
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
    marginBottom: 20,
  },

  section: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});