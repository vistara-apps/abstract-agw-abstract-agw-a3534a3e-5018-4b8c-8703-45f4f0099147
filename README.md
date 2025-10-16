# XPost Remix - Abstract AGW dApp

Transform X (Twitter) posts into AI-powered video NFTs on Abstract L2.

## Features

- **AI Video Generation**: Convert X posts into engaging videos with AI
- **Gasless NFT Minting**: Mint NFTs without gas fees using Abstract Global Wallet
- **Social Login**: Sign in with Google, Twitter, email, or passkeys
- **Cross-Platform Sharing**: Share videos across social media platforms
- **NFT Marketplace**: Showcase and trade your video NFTs

## Tech Stack

- **Frontend**: Next.js 15 + React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Smart Contracts**: Wagmi v2 + Viem v2
- **Styling**: Tailwind CSS
- **State Management**: React Query

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Abstract Global Wallet Integration

This dApp uses Abstract Global Wallet (AGW) for:
- Social login (Google, Twitter, email, passkeys)
- Gasless transactions via account abstraction
- Cross-application smart contract wallet
- Seamless user onboarding

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_ABSTRACT_CHAIN_ID=11124
NEXT_PUBLIC_ABSTRACT_RPC_URL=https://api.testnet.abs.xyz
NEXT_PUBLIC_NFT_CONTRACT_ADDRESS=your_contract_address
```

## Deployment

Build for production:
```bash
npm run build
npm start
```

## Learn More

- [Abstract Documentation](https://docs.abs.xyz)
- [Abstract Global Wallet](https://docs.abs.xyz/abstract-global-wallet)
- [Next.js Documentation](https://nextjs.org/docs)

## License

MIT
