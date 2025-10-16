'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { LinkIcon, VideoCameraIcon, CubeIcon } from '@heroicons/react/24/outline';

type VideoStatus = 'idle' | 'processing' | 'completed' | 'error';

export function CreateVideo() {
  const { address } = useAccount();
  const [xPostUrl, setXPostUrl] = useState('');
  const [videoStatus, setVideoStatus] = useState<VideoStatus>('idle');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState('');
  const [videoId, setVideoId] = useState('');

  const { writeContract, data: hash, isPending: isMinting } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  });

  const handleGenerateVideo = async () => {
    if (!xPostUrl.trim()) return;

    setVideoStatus('processing');
    
    // Simulate AI video generation (in production, call actual AI API)
    setTimeout(() => {
      const mockVideoUrl = `https://example.com/videos/${Date.now()}.mp4`;
      const mockVideoId = `video_${Date.now()}`;
      setGeneratedVideoUrl(mockVideoUrl);
      setVideoId(mockVideoId);
      setVideoStatus('completed');
    }, 3000);
  };

  const handleMintNFT = async () => {
    if (!generatedVideoUrl || !address) return;

    try {
      // In production, this would call your NFT contract on Abstract
      // For now, we'll simulate the transaction
      const mockContractAddress = '0x1234567890123456789012345678901234567890';
      
      writeContract({
        address: mockContractAddress as `0x${string}`,
        abi: [
          {
            name: 'mint',
            type: 'function',
            stateMutability: 'payable',
            inputs: [
              { name: 'to', type: 'address' },
              { name: 'tokenURI', type: 'string' },
            ],
            outputs: [{ name: 'tokenId', type: 'uint256' }],
          },
        ],
        functionName: 'mint',
        args: [address, generatedVideoUrl],
        value: parseEther('0'),
      });
    } catch (error) {
      console.error('Minting error:', error);
      setVideoStatus('error');
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg p-8 mb-12 border border-gray-800">
      <h2 className="text-3xl font-bold text-white mb-6">Create AI Video</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-gray-400 mb-2">X Post URL</label>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <LinkIcon className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={xPostUrl}
                onChange={(e) => setXPostUrl(e.target.value)}
                placeholder="https://x.com/username/status/..."
                className="w-full bg-gray-800 text-white px-10 py-3 rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none"
                disabled={videoStatus === 'processing'}
              />
            </div>
            <button
              onClick={handleGenerateVideo}
              disabled={!xPostUrl.trim() || videoStatus === 'processing'}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              <VideoCameraIcon className="w-5 h-5" />
              {videoStatus === 'processing' ? 'Generating...' : 'Generate Video'}
            </button>
          </div>
        </div>

        {videoStatus === 'processing' && (
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <div>
                <p className="text-white font-semibold">Processing your X post...</p>
                <p className="text-gray-400 text-sm">AI is generating your video with custom visuals and voiceover</p>
              </div>
            </div>
          </div>
        )}

        {videoStatus === 'completed' && generatedVideoUrl && (
          <div className="bg-gray-800 p-6 rounded-lg border border-green-500">
            <div className="mb-4">
              <p className="text-green-500 font-semibold mb-2">✓ Video Generated Successfully!</p>
              <div className="bg-black rounded-lg p-4 mb-4">
                <div className="aspect-video bg-gray-900 rounded flex items-center justify-center">
                  <VideoCameraIcon className="w-16 h-16 text-gray-600" />
                  <p className="text-gray-500 ml-4">Video Preview</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Video ID: {videoId}</p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={handleMintNFT}
                disabled={isMinting || isConfirming}
                className="bg-green-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <CubeIcon className="w-5 h-5" />
                {isMinting || isConfirming ? 'Minting...' : 'Mint as NFT (Gasless)'}
              </button>
              
              <button className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                Share to X
              </button>
            </div>

            {isConfirmed && hash && (
              <div className="mt-4 bg-green-900 bg-opacity-20 border border-green-500 p-4 rounded-lg">
                <p className="text-green-500 font-semibold mb-2">✓ NFT Minted Successfully!</p>
                <a
                  href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-400 text-sm break-all"
                >
                  View on Abstract Explorer →
                </a>
              </div>
            )}
          </div>
        )}

        {videoStatus === 'error' && (
          <div className="bg-red-900 bg-opacity-20 border border-red-500 p-4 rounded-lg">
            <p className="text-red-500 font-semibold">Error generating video. Please try again.</p>
          </div>
        )}
      </div>
    </div>
  );
}
