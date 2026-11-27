import QRCode from 'qrcode';

export interface QrGenerateOptions {
  darkColor?: string;
  lightColor?: string;
  width?: number;
}

export async function generateQrDataUrl(
  targetUrl: string,
  options: QrGenerateOptions = {}
): Promise<string> {
  const {
    darkColor = '#111827',
    lightColor = '#FFFFFF',
    width = 360,
  } = options;

  return QRCode.toDataURL(targetUrl, {
    errorCorrectionLevel: 'M',
    margin: 2,
    width,
    color: {
      dark: darkColor,
      light: lightColor,
    },
  });
}
