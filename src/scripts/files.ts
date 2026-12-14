// Préparation des fichiers côté navigateur : compression des photos
// pour rester sous la limite de corps des Netlify Functions (6 Mo).
export const LIMITS = {
  maxPhotos: 8,
  fileMB: 2.5,   // par fichier, après compression
  totalMB: 4,    // logo + photos (la fonction refuse au-delà de 4,5 Mo)
  maxSide: 1600, // px, côté le plus long des photos
};

const COMPRESSIBLE = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];

async function compress(file: File): Promise<File> {
  if (!COMPRESSIBLE.includes(file.type) || file.size < 300 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, LIMITS.maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file; // format non décodable par le navigateur (ex. HEIC sur Chrome)
  }
}

export async function prepareFiles(files: File[], max: number, keepFormat = false): Promise<File[]> {
  if (files.length > max) throw new Error(`${max} fichier(s) maximum ici.`);
  const out: File[] = [];
  for (const f of files) {
    // Le logo garde son format (transparence PNG, SVG) s'il est léger
    const light = f.size <= LIMITS.fileMB * 1024 * 1024;
    const c = f.type === 'image/svg+xml' || (keepFormat && light) ? f : await compress(f);
    if (c.size > LIMITS.fileMB * 1024 * 1024) {
      throw new Error(`« ${f.name} » est trop lourd (${(c.size / 1048576).toFixed(1)} Mo, maximum ${LIMITS.fileMB} Mo).`);
    }
    out.push(c);
  }
  return out;
}
