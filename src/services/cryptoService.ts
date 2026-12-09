import type { Crypto, CoinGeckoResponse } from '../types/crypto';

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

const cryptocurrencies = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', icon: '₿' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', icon: '♦' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', icon: '≋' },
];

export async function getCryptoPrices(): Promise<Crypto[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('No fue posible consultar los precios.');
  }

  const data: CoinGeckoResponse = await response.json();

  return cryptocurrencies
    .filter((crypto) => typeof data[crypto.id]?.usd === 'number')
    .map((crypto) => ({
      ...crypto,
      price: data[crypto.id].usd,
    }));
}