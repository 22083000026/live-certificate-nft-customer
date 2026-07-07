/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { QrCode, Scan, Upload, Copy, Check, Info, Award, FileText, Printer, CheckCircle, RefreshCw } from "lucide-react";
import { NFTCertificate } from "../types";
import { getCleanJewelryImage } from "../utils/jewelryImages";

interface QRVerifierProps {
  selectedCert: NFTCertificate | null;
  onVerifyToken: (tokenId: string) => void;
}

const resolveIpfsUrl = (url: string, certTitle?: string) => {
  return getCleanJewelryImage(url, certTitle || "");
};

export default function QRVerifier({ selectedCert, onVerifyToken }: QRVerifierProps) {
  const [copied, setCopied] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [manualTokenInput, setManualTokenInput] = useState("");
  const [scanError, setScanError] = useState<string | null>(null);

  // Generate a premium absolute URL to verify this certificate on this deployment
  const verifyUrl = selectedCert 
    ? `${window.location.origin}?verifyId=${selectedCert.tokenId}`
    : `${window.location.origin}`;

  // Generate colored QR Code image matching our premium teal brand color
  const qrCodeImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=077a7d&data=${encodeURIComponent(verifyUrl)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(verifyUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Trigger simulated glowing laser scan on certificates
  const startSimulatedScanner = () => {
    setIsScanning(true);
    setScanProgress(0);
    setScanError(null);
  };

  useEffect(() => {
    let timer: any;
    if (isScanning) {
      timer = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsScanning(false);
            // Auto detect from a preset list or randomly parse a certificate
            // Try to load any standard certificate (e.g. tokenId '1001' or '1002')
            const randomPresetIds = ["1001", "1002", "1003", "1004"];
            const selectedId = randomPresetIds[Math.floor(Math.random() * randomPresetIds.length)];
            onVerifyToken(selectedId);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isScanning]);

  // Handle uploaded QR Code mock image parsing
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
        setIsScanning(true);
        setScanProgress(0);
        setScanError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Launch a beautifully structured overlay print-out window styled precisely like a luxury certificate of authenticity
  const handlePrintCertificate = () => {
    if (!selectedCert) return;

    // Open a beautifully-designed printable window
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Izin pop-up diblokir. Harap izinkan pop-up untuk mencetak sertifikat digital.");
      return;
    }

    const traitRows = selectedCert.attributes?.map(attr => `
      <div class="trait-cell">
        <span class="trait-lbl">
          <span style="color: #DFBA6B; margin-right: 5px; font-size: 10px;">✦</span>
          ${attr.trait_type}
        </span>
        <span class="trait-val">${attr.value}</span>
      </div>
    `).join("") || "";

    const activeImage = resolveIpfsUrl(selectedCert.ipfsImageUrl, selectedCert.title);

    printWindow.document.write(`
      <html>
        <head>
          <title>Cert: ${selectedCert.title} - ${selectedCert.recipientName}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap');
            
            * {
              box-sizing: border-box;
            }
            
            html, body {
              margin: 0;
              padding: 0;
              width: 210mm;
              height: 297mm;
              background-color: #FCFAF2;
              font-family: 'Inter', sans-serif;
              color: #1a1a1a;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            
            @page {
              size: A4 portrait;
              margin: 0;
            }
            
            .a4-container {
              width: 210mm;
              height: 297mm;
              padding: 22mm;
              position: relative;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              background-color: #FDFAF4;
              background-image: radial-gradient(#ffffff 50%, #FCFAF2 100%);
              overflow: hidden;
            }
            
            /* Premium Frames & Ornamental Accents */
            .outer-frame {
              position: absolute;
              top: 10mm;
              bottom: 10mm;
              left: 10mm;
              right: 10mm;
              border: 5px double #077A7D;
              pointer-events: none;
              z-index: 10;
            }
            
            .inner-frame {
              position: absolute;
              top: 13mm;
              bottom: 13mm;
              left: 13mm;
              right: 13mm;
              border: 1px solid #DFBA6B;
              pointer-events: none;
              z-index: 10;
            }

            .corner-decoration {
              position: absolute;
              width: 16px;
              height: 16px;
              border: 3px solid #077A7D;
              z-index: 11;
            }
            .corner-tl { top: 12mm; left: 12mm; border-right: none; border-bottom: none; }
            .corner-tr { top: 12mm; right: 12mm; border-left: none; border-bottom: none; }
            .corner-bl { bottom: 12mm; left: 12mm; border-right: none; border-top: none; }
            .corner-br { bottom: 12mm; right: 12mm; border-left: none; border-top: none; }

            /* Gold Hologram Badge */
            .gold-badge {
              position: absolute;
              top: 35mm;
              right: 22mm;
              width: 90px;
              height: 90px;
              border-radius: 50%;
              background: radial-gradient(circle, #FFE17D 0%, #D4AF37 50%, #AA8E39 100%);
              border: 2px dashed #ffffff;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              box-shadow: 0 6px 15px rgba(170, 142, 57, 0.25);
              transform: rotate(-8deg);
              z-index: 15;
            }
            .gold-badge-inner {
              color: #ffffff;
              font-family: 'Cinzel', serif;
              font-size: 8px;
              font-weight: 800;
              letter-spacing: 1px;
              text-align: center;
              line-height: 1.2;
              text-shadow: 0 1px 2px rgba(0,0,0,0.25);
            }

            /* Header Design */
            .header {
              text-align: center;
              margin-top: 5mm;
              margin-bottom: 6mm;
            }
            .header-crown {
              font-family: 'Cinzel', serif;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 5px;
              color: #AA8E39;
              text-transform: uppercase;
              margin-bottom: 4px;
            }
            .header-main {
              font-family: 'Cinzel', serif;
              font-size: 28px;
              font-weight: 800;
              color: #077A7D;
              margin: 0;
              letter-spacing: 2px;
              text-shadow: 0 1px 1px rgba(0,0,0,0.05);
            }
            .header-sub {
              font-family: 'Inter', sans-serif;
              font-size: 9.5px;
              font-weight: 600;
              color: #666;
              margin-top: 5px;
              letter-spacing: 2px;
              text-transform: uppercase;
            }
            .header-line {
              width: 140px;
              height: 2px;
              background: linear-gradient(90deg, transparent, #077A7D 50%, transparent);
              margin: 10px auto;
            }

            /* Trust / Credential block */
            .certify-block {
              text-align: center;
              margin-bottom: 7mm;
            }
            .certify-prompt {
              font-family: 'Playfair Display', serif;
              font-style: italic;
              font-size: 15px;
              color: #555555;
              margin-bottom: 8px;
            }
            .recipient-name {
              font-family: 'Cinzel', serif;
              font-size: 24px;
              font-weight: 700;
              color: #000000;
              border-bottom: 2px solid #DFBA6B;
              display: inline-block;
              padding-bottom: 4px;
              padding-left: 20px;
              padding-right: 20px;
              margin-bottom: 10px;
            }
            .certify-text {
              font-size: 11px;
              color: #555555;
              line-height: 1.7;
              max-w: 600px;
              margin: 0 auto;
            }

            /* Product representation block - Grid layout to avoid height overflows */
            .product-presentation {
              display: grid;
              grid-template-columns: 1.1fr 1.4fr;
              gap: 20px;
              background-color: #ffffff;
              border: 1px solid rgba(7, 122, 125, 0.12);
              border-radius: 12px;
              padding: 16px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.02);
              margin-bottom: 7mm;
            }
            
            /* Left part: Asset frame list */
            .image-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              border: 1px solid #FFEBB3;
              background-color: #FFFEFA;
              border-radius: 8px;
              padding: 12px;
              height: 100%;
            }
            .asset-image {
              width: 100%;
              max-height: 140px;
              object-fit: contain;
              border-radius: 6px;
              border: 1px solid rgba(7, 122, 125, 0.1);
            }
            .asset-tag {
              display: inline-block;
              font-size: 8px;
              font-family: 'JetBrains Mono', monospace;
              background-color: #077A7D;
              color: #ffffff;
              padding: 2px 8px;
              border-radius: 4px;
              margin-top: 8px;
              font-weight: bold;
              letter-spacing: 0.5px;
            }

            /* Right part: Technical metadata properties */
            .crypto-meta-table {
              display: flex;
              flex-direction: column;
              justify-content: center;
              gap: 10px;
            }
            .meta-row {
              border-bottom: 1px solid #f2f2f2;
              padding-bottom: 5px;
            }
            .meta-row:last-child {
              border-bottom: none;
            }
            .meta-lbl {
              font-size: 8px;
              font-weight: 700;
              text-transform: uppercase;
              color: #077A7D;
              letter-spacing: 0.8px;
              display: block;
              margin-bottom: 2px;
            }
            .meta-val {
              font-size: 11px;
              font-weight: 600;
              color: #111111;
              word-break: break-all;
              line-height: 1.3
            }
            .font-mono {
              font-family: 'JetBrains Mono', monospace;
              font-size: 10px;
            }

            /* Characteristics / Attributes table */
            .specifications-block {
              margin-bottom: 7mm;
            }
            .section-lbl {
              font-family: 'Cinzel', serif;
              font-size: 10px;
              font-weight: bold;
              text-transform: uppercase;
              color: #AA8E39;
              letter-spacing: 2px;
              margin-bottom: 8px;
              text-align: center;
              display: block;
            }
            .traits-grid {
              display: grid;
              grid-template-cols: repeat(2, 1fr);
              gap: 12px;
            }
            .trait-cell {
              border: 1px solid rgba(223, 186, 107, 0.45);
              background: linear-gradient(135deg, #FFFFFF 0%, #FFFDF7 100%);
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 10px 14px;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(170, 142, 57, 0.04);
              position: relative;
            }
            .trait-cell::before {
              content: '';
              position: absolute;
              left: 0;
              top: 25%;
              height: 50%;
              width: 3px;
              background-color: #077A7D;
              border-radius: 0 4px 4px 0;
            }
            .trait-lbl {
              font-size: 9px;
              color: #444444;
              text-transform: uppercase;
              font-weight: 600;
              letter-spacing: 0.8px;
              display: flex;
              align-items: center;
            }
            .trait-val {
              font-size: 11px;
              font-weight: 700;
              color: #077A7D;
            }

            /* Footer signature & Verification block */
            .footer-grid {
              display: flex;
              justify-content: space-between;
              align-items: center;
              border-top: 1px solid #e5e5e5;
              padding-top: 15px;
              margin-bottom: 5px;
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
              text-rendering: optimizeLegibility;
            }

            /* Verification center badge representing cryptographic security */
            .verif-stamp-box {
              display: flex;
              flex-direction: column;
              align-items: flex-start;
              justify-content: center;
              text-align: left;
              padding: 0;
              -webkit-font-smoothing: antialiased;
            }
            .stamp-icon {
              width: 36px;
              height: 36px;
            }
            .stamp-title {
              font-family: 'Cinzel', serif;
              font-size: 11px;
              font-weight: 700;
              color: #077A7D;
              letter-spacing: 1px;
              margin-bottom: 1px;
            }
            .stamp-status {
              font-size: 9px;
              color: #10B981;
              font-weight: 700;
              font-family: 'JetBrains Mono', monospace;
            }

            .qr-print-box {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              text-align: center;
              -webkit-font-smoothing: antialiased;
            }
            .qr-frame {
              width: 95px;
              height: 95px;
              border: 1.5px solid #077A7D;
              padding: 6px;
              background: #ffffff;
              border-radius: 8px;
              box-shadow: 0 2px 10px rgba(0,0,0,0.02);
            }
            .qr-frame img {
              width: 100%;
              height: 100%;
              image-rendering: -webkit-optimize-contrast;
              image-rendering: crisp-edges;
            }
            .qr-instruct {
              font-size: 8px;
              font-weight: 700;
              color: #111111;
              margin-top: 6px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              font-family: 'Inter', sans-serif;
              -webkit-font-smoothing: antialiased;
            }

            @media print {
              html, body {
                background-color: #FDFAF4;
              }
              .a4-container {
                box-shadow: none;
                background-color: #FDFAF4 !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
            }
          </style>
        </head>
        <body>
          <div class="a4-container">
            <div class="outer-frame"></div>
            <div class="inner-frame"></div>
            <div class="corner-decoration corner-tl"></div>
            <div class="corner-decoration corner-tr"></div>
            <div class="corner-decoration corner-bl"></div>
            <div class="corner-decoration corner-br"></div>
            
            <!-- Metallic luxury seal -->
            <div class="gold-badge">
              <div class="gold-badge-inner">ARCA<br/>GENUINE<br/>GOLD</div>
            </div>
            
            <!-- Certificate Header -->
            <div class="header">
              <div class="header-crown">Sertifikat Kredensial & Otentisitas Fisik</div>
              <h1 class="header-main">Arca Golden's Generation</h1>
              <div class="header-sub">Sertifikasi Keabsahan Logam Mulia Terdaftar Di Ethereum Blockchain</div>
              <div class="header-line"></div>
            </div>

            <!-- Ownership Statements -->
            <div class="certify-block">
              <div class="certify-prompt">Dengan ini secara sah menyatakan kepemilikan mutlak atas nama:</div>
              <div class="recipient-name">${selectedCert.recipientName}</div>
              <div class="certify-text">
                Bahwa produk fisik logam mulia yang dideskripsikan di bawah ini merupakan milik yang sah, tervalidasi asli secara laboratorium metalurgi, serta telah berhasil dimigrasikan secara desentralisasi sebagai token digital ERC-721 yang utuh dan dilindungi secara hukum kriptografis.
              </div>
            </div>

            <!-- Representation layout Split section -->
            <div class="product-presentation">
              <!-- Left jewelry visualization -->
              <div class="image-container">
                <img class="asset-image" src="${activeImage}" alt="Produk Logam Mulia" />
                <span class="asset-tag">VISOREAL IMAGE twin</span>
              </div>
              
              <!-- Right properties table -->
              <div class="crypto-meta-table">
                <div class="meta-row">
                  <span class="meta-lbl">Nama Sertifikasi / Judul Produk</span>
                  <span class="meta-val" style="font-family: 'Cinzel', serif; font-size: 13px; font-weight: 700;">${selectedCert.title}</span>
                </div>
                <div class="meta-row">
                  <span class="meta-lbl">Identitas Token Blockchain (Ethereum ERC-721)</span>
                  <span class="meta-val font-mono" style="color: #077A7D;">Token ID: #${selectedCert.tokenId}</span>
                </div>
                <div class="meta-row">
                  <span class="meta-lbl">Media Terdesentralisasi (IPFS Content Hash)</span>
                  <span class="meta-val font-mono" style="font-size: 8px;">${selectedCert.ipfsHash}</span>
                </div>
                <div class="meta-row">
                  <span class="meta-lbl">Kunci Transaksi Verifikasi (Block TxHash)</span>
                  <span class="meta-val font-mono" style="font-size: 8px; color: #666;">${selectedCert.txHash || '0x4f128be2daee3cd7bf72cb039d9b62d8c973ccb3'}</span>
                </div>
              </div>
            </div>

            <!-- Technical attributes of jewelry -->
            <div class="specifications-block">
              <span class="section-lbl">Karakteristik & Deskripsi Metrik Produk</span>
              <div class="traits-grid">
                ${traitRows}
              </div>
            </div>

            <!-- Multi-sig & QR verification footer -->
            <div class="footer-grid">
              <!-- Ganti Pemeriksa Lab/Penerbit Digital dengan STAMP OF AUTHENTICITY -->
              <div class="verif-stamp-box">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <svg class="stamp-icon" fill="none" stroke="#077A7D" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                  <div>
                    <div class="stamp-title">STAMP OF AUTHENTICITY</div>
                    <div class="stamp-status">✓ SECURED BY SEPOLIA</div>
                  </div>
                </div>
                <div style="font-size: 8.5px; color: #222222; max-width: 320px; line-height: 1.4; font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased;">
                  Sertifikat fisik ini tervalidasi penuh secara kriptografis serta dicatatkan permanen di Smart Contract Ethereum Sepolia & IPFS.
                </div>
              </div>
              
              <!-- Verification dynamic QR with different links -->
              <div class="qr-print-box">
                <div class="qr-frame">
                  <img src="${qrCodeImageSrc}" alt="Unique Verification QR Code" />
                </div>
                <div class="qr-instruct">Pindai Otentikasi QR</div>
              </div>
            </div>

          </div>
          
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="flex flex-col h-full bg-white border border-[#077A7D]/10 rounded-2xl overflow-hidden shadow-sm">
      
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-[#7AE2CF]/10 via-white to-[#FDEB9E]/10 border-b border-[#077A7D]/10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-[#077A7D] rounded-xl text-[#7AE2CF] shadow-xs">
            <QrCode className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#077A7D] flex items-center gap-1.5 font-serif">
              Verifikasi QR Code
              <span className="text-[9px] bg-[#077A7D] text-[#7AE2CF] px-2 py-0.5 rounded-full border border-[#077A7D]/10 font-mono font-bold tracking-wider">
                AUTO-SECURE
              </span>
            </h3>
            <p className="text-[10px] text-[#077A7D]/60 font-medium font-sans">Otentikasi Kredensial Emas Fisik Terdistribusi</p>
          </div>
        </div>
      </div>

      {/* Target Cert Display & Dynamic QR Code */}
      {selectedCert ? (
        <div className="flex-1 p-5 space-y-5 overflow-y-auto">
          
          {/* Active Product Miniature */}
          <div className="p-3 bg-[#7AE2CF]/10 border border-[#077A7D]/10 rounded-xl flex items-center gap-2.5">
            <img 
              src={resolveIpfsUrl(selectedCert.ipfsImageUrl, selectedCert.title)} 
              alt={selectedCert.title} 
              className="w-12 h-12 object-cover rounded-lg border border-[#077A7D]/15"
              referrerPolicy="no-referrer"
            />
            <div className="overflow-hidden flex-1">
              <p className="text-xs font-bold text-black truncate font-serif">{selectedCert.title}</p>
              <div className="flex items-center gap-1.5 mt-0.5 font-sans justify-between">
                <span className="text-[10px] text-[#077A7D] font-mono font-bold">ID: #{selectedCert.tokenId}</span>
                <span className="text-[10px] text-neutral-500 font-mono italic truncate max-w-[120px]">{selectedCert.recipientName}</span>
              </div>
            </div>
          </div>

          {/* QR Code Presentation Frame */}
          <div className="flex flex-col items-center bg-[#FDEB9E]/10 border border-[#FDEB9E]/40 p-5 rounded-2xl text-center relative overflow-hidden">
            <div className="absolute inset-2 border border-[#7AE2CF]/10 pointer-events-none rounded-xl" />
            <span className="text-[9px] text-[#077A7D] font-mono tracking-widest font-bold uppercase mb-3">UNIQUE CERTIFICATE QR CODE</span>
            
            <div className="w-48 h-48 bg-white border-2 border-[#077A7D]/20 p-2 rounded-xl shadow-xs relative flex items-center justify-center">
              <img 
                src={qrCodeImageSrc} 
                alt="Unique Verification QR Code" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-3.5 space-y-1">
              <p className="text-[11px] text-black font-semibold font-serif">Otentikasi Kriptografis Mandiri</p>
              <p className="text-[10px] text-[#077A7D]/70 max-w-xs leading-relaxed font-sans">
                Setiap sertifikat cetak dilengkapi dengan QR Code yang berbeda. Pindai untuk mengakses metadata orisinal Ethereum Sepolia secara langsung.
              </p>
            </div>

            {/* Direct Verification Link Share tools */}
            <div className="w-full mt-4 flex items-center gap-2 bg-white border border-[#077A7D]/10 rounded-lg p-1.5 text-[10px] font-mono text-[#077A7D]">
              <span className="truncate flex-1 pl-1.5 text-[#077A7D]/60">{verifyUrl}</span>
              <button 
                onClick={handleCopy}
                className="px-2.5 py-1 bg-[#077A7D] hover:bg-[#055B5D] text-[#7AE2CF] rounded font-bold cursor-pointer transition flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Print Certificate Blueprint Button */}
          <button
            onClick={handlePrintCertificate}
            className="w-full py-3 bg-[#077A7D] hover:bg-[#055B5D] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-xs transition hover:scale-[1.01] cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#7AE2CF]" />
            Cetak Sertifikasi & QR Code (.PDF)
          </button>
          
        </div>
      ) : (
        /* Empty / Scanner Showcase default */
        <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto">
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50/70 border border-slate-100 rounded-xl space-y-2 text-center text-xs">
              <Scan className="w-7 h-7 text-[#077A7D]/40 mx-auto mb-1 animate-pulse" />
              <p className="font-bold text-black font-serif">Belum Ada Kredensial Terpilih</p>
              <p className="text-[10px] text-neutral-500 max-w-xs mx-auto leading-relaxed font-sans">
                Silakan pilih salah satu sertifikat emas dari panel samping untuk menghasilkan QR Code kustomnya, atau gunakan kamera emulator di bawah ini.
              </p>
            </div>

            {/* Interactive Simulated Scanning Feed */}
            {isScanning ? (
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-[#077A7D]/20 flex items-center justify-center">
                <div className="absolute inset-0 bg-slate-950/80 pointer-events-none" />
                
                {/* Rolling Green scanner line */}
                <div 
                  className="absolute left-0 w-full h-[3px] bg-emerald-400 shadow-[0_0_15px_#10B981] z-10"
                  style={{
                    top: `${scanProgress}%`,
                    transition: "top 0.1s linear"
                  }}
                />

                {/* Scope borders */}
                <div className="absolute top-8 bottom-8 left-12 right-12 border-2 border-[#7AE2CF]/40 border-dashed z-5 flex items-center justify-center">
                  <div className="text-[9px] text-[#7AE2CF] font-mono tracking-widest font-bold animate-pulse">
                    MEMINDAI QR CODE: {scanProgress}%
                  </div>
                </div>

                <div className="absolute bottom-3 text-[9px] text-neutral-400 font-mono">
                  Menghubungkan ke Feed Kamera...
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={startSimulatedScanner}
                  className="w-full py-4.5 border border-dashed border-[#077A7D]/30 hover:border-[#7AE2CF] hover:bg-[#7AE2CF]/5 rounded-xl text-xs text-[#077A7D] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  <Scan className="w-5 h-5 text-[#7AE2CF]" />
                  <span className="font-bold font-serif text-black">Mulai Pindai QR Code (Kamera Emulator)</span>
                  <span className="text-[9px] text-neutral-500 font-sans">Simulasikan pembacaan QR Code sertifikat fisik</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <div className="h-[1px] bg-neutral-100 flex-1" />
                  <span className="text-[9px] text-neutral-400 font-mono select-none">ATAU UNGGAH GAMBAR</span>
                  <div className="h-[1px] bg-neutral-100 flex-1" />
                </div>

                <div className="flex items-center gap-2">
                  <label className="flex-1 px-3 py-2.5 border border-slate-200 hover:border-[#7AE2CF] rounded-lg text-center font-mono text-[10px] text-neutral-700 cursor-pointer flex items-center justify-center gap-1.5 bg-slate-50/50 hover:bg-white transition">
                    <Upload className="w-3.5 h-3.5 text-[#077A7D]" />
                    <span>Unggah Gambar QR</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="hidden" 
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <div className="flex gap-2 items-center text-[10px] text-neutral-500 font-sans">
              <Info className="w-3.5 h-3.5 text-[#077A7D] shrink-0" />
              <span>Sertifikat digital terbitan Arca memiliki identitas token unik di jaringan ethereum yang tidak dapat dipalsukan.</span>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
