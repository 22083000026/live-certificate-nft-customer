/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NFTCertificate {
  tokenId: string;
  title: string;
  recipientName: string;
  recipientWallet: string;
  issuer: string;
  issueDate: string;
  ipfsHash: string;
  ipfsImageUrl: string;
  description: string;
  isVerified: boolean;
  txHash: string;
  blockchainNetwork: string;
  attributes: {
    trait_type: string;
    value: string | number;
  }[];
  issuerSignature?: string;
}

export interface VerificationResult {
  isValid: boolean;
  contractAddress: string;
  network: string;
  blockNumber: number;
  timestamp: string;
  ownerAddress: string;
  metadataVerified: boolean;
}

export interface SearchState {
  query: string;
  isLoading: boolean;
  results: NFTCertificate[];
  error: string | null;
  searched: boolean;
}
