'use client';

import { http, createConfig } from 'wagmi';
import { base } from 'wagmi/chains';
import { baseAccount, injected } from 'wagmi/connectors';

export const config = createConfig({
  chains: [base],
  connectors: [
    injected(), 
    baseAccount({
      appName: 'My Base App', 
    }),
  ],
  ssr: true,
  transports: {
    [base.id]: http(),
  },
});