'use client';

import { CheckCircleIcon } from '@heroicons/react/24/solid';

const features = [
  {
    title: 'Social Login',
    description: 'Sign in with Google, Twitter, email, or passkeys - no seed phrases needed',
  },
  {
    title: 'Smart Contract Wallet',
    description: 'Your wallet works across all Abstract applications automatically',
  },
  {
    title: 'Gasless Transactions',
    description: 'Mint NFTs without paying gas fees thanks to account abstraction',
  },
  {
    title: 'AI-Powered Creation',
    description: 'Advanced AI transforms text into engaging video content',
  },
  {
    title: 'IPFS Storage',
    description: 'Decentralized storage ensures your content is permanent and verifiable',
  },
  {
    title: 'NFT Marketplace',
    description: 'Showcase and trade your unique video NFTs with other creators',
  },
];

export function Features() {
  return (
    <div className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Built for Scale - 100M+ Users
          </h2>
          <p className="text-xl text-gray-400">
            Powered by Abstract Global Wallet and ZK Stack technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-green-500 transition-colors"
            >
              <div className="flex items-start gap-4">
                <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
