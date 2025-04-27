
import { useState, useEffect } from 'react';

interface QRCodeProps {
  value: string;
  size?: number;
}

const QRCode = ({ value, size = 200 }: QRCodeProps) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    // In a real app, we would generate an actual QR code
    // For now, we'll use a placeholder image
    const encodedValue = encodeURIComponent(value);
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedValue}`;
    setQrCodeUrl(url);
  }, [value, size]);

  return (
    <div className="ru-qr-container">
      <img 
        src={qrCodeUrl} 
        alt="QR Code" 
        width={size} 
        height={size} 
        className="max-w-full h-auto"
      />
    </div>
  );
};

export default QRCode;
