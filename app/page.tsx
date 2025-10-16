'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { CreateVideo } from '@/components/CreateVideo';
import { MyNFTs } from '@/components/MyNFTs';
import { Features } from '@/components/Features';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        {!isConnected ? (
          <>
            <Hero />
            <Features />
          </>
        ) : (
          <div className="max-w-7xl mx-auto px-6 py-12">
            <CreateVideo />
            <MyNFTs />
          </div>
        )}
      </main>
    </div>
  );
}
