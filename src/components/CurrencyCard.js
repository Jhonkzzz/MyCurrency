import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

export default function CurrencyCard({ data, onPress }) {
  const positive = Number(data.pctChange) >= 0;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.symbol}>
        {data.code}
      </Text>

      <Text style={styles.name}>
        {data.name}
      </Text>

      <Text style={styles.price}>
        R$ {Number(data.bid).toFixed(2)}
      </Text>

      <Text
        style={[
          styles.change,
          {
            color: positive ? '#00D26A' : '#FF4D4D',
          },
        ]}
      >
        {data.pctChange}%
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#15233D',
    borderRadius: 18,
    padding: 15,
    marginBottom: 15,
  },

  symbol: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  name: {
    color: '#AAA',
    marginTop: 5,
    fontSize: 12,
  },

  price: {
    color: '#FFF',
    marginTop: 15,
    fontSize: 20,
    fontWeight: 'bold',
  },

  change: {
    marginTop: 10,
    fontWeight: 'bold',
  },
});