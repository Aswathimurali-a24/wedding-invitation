import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { WEDDING_DATA } from '../data/weddingData';

export function LocationQR() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(WEDDING_DATA.mapsUrl, {
      margin: 1,
      width: 320,
      color: {
        dark: '#560D12',
        light: '#FBF1DA',
      },
    })
      .then((url) => {
        if (active) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (active) {
          setQrDataUrl('');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (!qrDataUrl) {
    return (
      <div className="w-36 h-36 border border-[#E9B44C]/50 bg-[#FBF1DA] flex items-center justify-center text-xs text-[#560D12]">
        Map QR
      </div>
    );
  }

  return (
    <div className="inline-block p-2.5 bg-[#FBF1DA] border-2 border-[#E9B44C] rounded-sm">
      <img
        src={qrDataUrl}
        alt="QR code linking to Cacatte Conventional Centre, Mahe on Google Maps"
        className="w-36 h-36 block"
      />
    </div>
  );
}
