export interface Crypto {
  id: string;
  name: string;
  symbol: string;
  icon: string;
  price: number;
}

export interface CoinGeckoResponse {
  [id: string]: {
    usd: number;
  };
}

export type RequestStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'error'
  | 'empty';