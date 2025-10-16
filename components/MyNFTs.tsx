'use client';

import { useAccount } from 'wagmi';
import { CubeIcon, ShareIcon } from '@heroicons/react/24/outline';

// Mock NFT data - in production, fetch from blockchain
const mockNFTs = [
  {
    id: '1',
    tokenId: '1',
    videoUrl: 'https://example.com/video1.mp4',
    thumbnailUrl: 'https://example.com/thumb1.jpg',
    title: 'AI Video NFT #1',
    mintDate: '2024-01-15',
    txHash: '0xabcd...1234',
  },
  {
    id: '2',
    tokenId: '2',
    videoUrl: 'https://example.com/video2.mp4',
    thumbnailUrl: 'https://example.com/thumb2.jpg',
    title: 'AI Video NFT #2',
    mintDate: '2024-01-14',
    txHash: '0xefgh...5678',
  },
];

export function MyNFTs() {
  const { address } = useAccount();

  if (!address) return null;

  return (
    <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
      <h2 className="text-3xl font-bold text-white mb-6">My Video NFTs</h2>
      
      {mockNFTs.length === 0 ? (
        <div className="text-center py-12">
          <CubeIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No NFTs minted yet. Create your first AI video above!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockNFTs.map((nft) => (
            <div
              key={nft.id}
              className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-green-500 transition-colors"
            >
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                <CubeIcon className="w-12 h-12 text-gray-600" />
              </div>
              
              <div className="p-4">
                <h3 className="text-white font-semibold mb-2">{nft.title}</h3>
                <p className="text-gray-400 text-sm mb-1">Token ID: {nft.tokenId}</p>
                <p className="text-gray-400 text-sm mb-4">Minted: {nft.mintDate}</p>
                
                <div className="flex gap-2">
                  <a
                    href={`https://explorer.testnet.abs.xyz/tx/${nft.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-blue-500 text-white text-center px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors"
                  >
                    View on Explorer
                  </a>
                  <button className="bg-gray-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-600 transition-colors">
                    <ShareIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
