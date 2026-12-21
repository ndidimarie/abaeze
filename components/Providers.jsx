"use client";
import { WagmiProvider, createConfig, http } from "wagmi";
import { base, baseSepolia, mainnet } from "wagmi/chains";
import { injected, coinbaseWallet } from "wagmi/connectors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export const config = createConfig({
  chains: [base, baseSepolia, mainnet],
  connectors: [
    injected({ shimDisconnect: true }),
    coinbaseWallet({ appName: "ABAEZE", appLogoUrl: "https://www.abaeze.com/coin-192.png" }),
  ],
  transports: { [base.id]: http(), [baseSepolia.id]: http(), [mainnet.id]: http() },
  ssr: true,
});

export default function Providers({ children }) {
  const [qc] = useState(() => new QueryClient());
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
