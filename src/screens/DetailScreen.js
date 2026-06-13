import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function DetailScreen({ route }) {
  const { currency } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {currency.code}/{currency.codein}
      </Text>

      <View style={styles.graph}>
        <Text style={styles.graphText}>
          Gráfico (Mock)
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.item}>
          Alta: {currency.high}
        </Text>

        <Text style={styles.item}>
          Baixa: {currency.low}
        </Text>

        <Text style={styles.item}>
          Variação: {currency.varBid}
        </Text>

        <Text style={styles.item}>
          Variação %: {currency.pctChange}
        </Text>

        <Text style={styles.item}>
          Compra: {currency.bid}
        </Text>

        <Text style={styles.item}>
          Venda: {currency.ask}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071A2F',
    padding: 20,
  },

  title: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 20,
  },

  graph: {
    height: 220,
    backgroundColor: '#15233D',
    borderRadius: 20,
    marginTop: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  graphText: {
    color: '#AAA',
  },

  info: {
    marginTop: 25,
    backgroundColor: '#15233D',
    borderRadius: 20,
    padding: 20,
  },

  item: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 12,
  },
});