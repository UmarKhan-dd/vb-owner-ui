import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QRCodeGeneratorProps {
  value: string;
  size?: number;
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({ 
  value, 
  size = 256 
}) => {
  const [qrCodeDataURL, setQrCodeDataURL] = useState<string>('');

  useEffect(() => {
    if (value) {
      QRCode.toDataURL(value, { width: size })
        .then((url: string) => {
          setQrCodeDataURL(url);
        })
        .catch((err: Error) => {
          console.error('Error generating QR code:', err);
        });
    }
  }, [value, size]);

  return (
    <div className="flex justify-center">
      {qrCodeDataURL ? (
        <img src={qrCodeDataURL} alt={`QR Code for ${value}`} />
      ) : (
        <p>Loading QR code...</p>
      )}
    </div>
  );
};

export default QRCodeGenerator;

