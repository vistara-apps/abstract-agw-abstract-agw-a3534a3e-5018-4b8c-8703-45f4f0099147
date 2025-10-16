export interface Video {
  videoId: string;
  userId: string;
  originalXPostUrl: string;
  generatedVideoUrl: string;
  thumbnailUrl: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  generationParams: {
    voiceType?: string;
    visualStyle?: string;
  };
  creationDate: string;
  lastUpdateDate: string;
}

export interface NFT {
  nftId: string;
  videoId: string;
  minterId: string;
  contractAddress: string;
  tokenId: string;
  chain: string;
  mintTransactionHash: string;
  mintDate: string;
  isListedForSale: boolean;
  listingPrice?: number;
}

export interface User {
  abstractWalletId: string;
  email?: string;
  username?: string;
  socialProviders: string[];
  creationDate: string;
}
