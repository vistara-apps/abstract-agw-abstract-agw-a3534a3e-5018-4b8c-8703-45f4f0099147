'use client';

import { useConnect } from 'wagmi';
import { VideoCameraIcon, CubeIcon, ShareIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Transform X Posts into AI Video NFTs
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Convert static tweets into dynamic AI-enhanced videos and mint them as unique NFTs on Abstract L2. 
            Powered by Abstract Global Wallet for seamless, gasless transactions.
          </p>
          <button
            onClick={handleConnect}
            className="bg-green-500 text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors shadow-lg"
          >
            Get Started - Connect Wallet
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
            <VideoCameraIcon className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">AI Video Generation</h3>
            <p className="text-gray-400">
              Transform any X post into an engaging video with AI-powered visuals, voiceovers, and effects.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
            <CubeIcon className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">Gasless NFT Minting</h3>
            <p className="text-gray-400">
              Mint your videos as NFTs on Abstract L2 with zero gas fees using Abstract Global Wallet.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
            <ShareIcon className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">Cross-Platform Sharing</h3>
            <p className="text-gray-400">
              Share your AI-enhanced videos across social platforms to maximize reach and engagement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
