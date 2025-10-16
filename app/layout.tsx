import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "XPost Remix - Transform X Posts into AI Video NFTs",
  description: "Convert static X posts into dynamic AI-enhanced videos and mint them as NFTs on Abstract L2",
  keywords: ["NFT", "AI Video", "Abstract", "Web3", "X Posts", "Twitter"],
  openGraph: {
    title: "XPost Remix",
    description: "Transform X posts into AI-powered video NFTs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
