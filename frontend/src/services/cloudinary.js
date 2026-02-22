import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from '../lib/constants';

/**
 * Uploads a file directly to Cloudinary using an unsigned preset.
 * Returns the secure URL on success or throws an error.
 */
export async function uploadToCloudinary(file) {
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error('Cloudinary configuration missing');
  }

  // Cloudinary presets may be configured to allow "jpeg" but not "jpg",
  // which leads to errors like "Image file format jpg not allowed".  To
  // work around that we clone the file with a .jpeg extension & MIME type
  // whenever a `.jpg` file is chosen.
  if (file.name && file.name.toLowerCase().endsWith('.jpg')) {
    try {
      file = new File([file], file.name.replace(/\.jpg$/i, '.jpeg'), {
        type: 'image/jpeg',
      });
    } catch {
      // older browsers may not support File constructor; ignore then
    }
  }

  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`;
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  const resp = await fetch(url, {
    method: 'POST',
    body: formData,
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Cloudinary upload failed: ${errText}`);
  }

  const data = await resp.json();
  if (!data.secure_url) {
    throw new Error('Cloudinary did not return a URL');
  }
  return data.secure_url;
}
