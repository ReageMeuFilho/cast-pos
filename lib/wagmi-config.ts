import { http, createConfig } from "wagmi"
import { arbitrumSepolia } from "wagmi/chains"
import { injected, coinbaseWallet } from "wagmi/connectors"

export const config = createConfig({
  chains: [arbitrumSepolia],
  connectors: [
    injected({
      target: "metaMask",
      shimDisconnect: true,
    }),
    coinbaseWallet({
      appName: "Cast-POS",
      appLogoUrl: "https://v0-pos-mini-app.vercel.app/icon-192.jpg",
    }),
  ],
  transports: {
    [arbitrumSepolia.id]: http(),
  },
})
