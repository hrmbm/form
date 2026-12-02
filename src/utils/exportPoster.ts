import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

export const POSTER_WIDTH = 540;
export const POSTER_HEIGHT = 675;

async function waitForImages(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalWidth > 0) {
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    })
  );
}

export async function renderElementToPngDataUrl(
  element: HTMLElement,
  width: number,
  height: number,
  pixelRatio = 2
): Promise<string> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }
  await waitForImages(element);

  return toPng(element, {
    width,
    height,
    pixelRatio,
    cacheBust: false,
    style: {
      transform: 'none',
      transformOrigin: 'top left',
      margin: '0',
    },
  });
}

export async function renderPosterToPngDataUrl(
  element: HTMLElement
): Promise<string> {
  return renderElementToPngDataUrl(element, POSTER_WIDTH, POSTER_HEIGHT, 2);
}

export function triggerPngDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function exportElementToA4Pdf(
  element: HTMLElement,
  width: number,
  height: number,
  filename: string
): Promise<void> {
  const pngDataUrl = await renderElementToPngDataUrl(element, width, height, 2);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  pdf.addImage(pngDataUrl, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  const blob = pdf.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = blobUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
}
