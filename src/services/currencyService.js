export async function getCurrencies() {

  const response = await fetch(
    'https://economia.awesomeapi.com.br/last/BTC-BRL,ETH-BRL,SOL-BRL,XRP-BRL,BNB-BRL,LTC-BRL'
  );

  return await response.json();
}