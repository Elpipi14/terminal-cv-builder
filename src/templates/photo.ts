import type { LocalPhoto } from '../types/cv'

export const MAX_PHOTO_BYTES = 3 * 1024 * 1024
export const ACCEPTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const

export type PhotoError = 'type' | 'size' | 'invalid'

function isAcceptedType(type: string): boolean {
  return ACCEPTED_PHOTO_TYPES.includes(type as (typeof ACCEPTED_PHOTO_TYPES)[number])
}

function decodeImage(objectUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve()
    image.onerror = () => reject(new Error('invalid'))
    image.src = objectUrl
  })
}

export async function createLocalPhoto(file: File): Promise<LocalPhoto> {
  if (!isAcceptedType(file.type)) throw new Error('type')
  if (file.size > MAX_PHOTO_BYTES) throw new Error('size')
  if (typeof URL.createObjectURL !== 'function') throw new Error('invalid')

  const objectUrl = URL.createObjectURL(file)
  try {
    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(file)
      bitmap.close()
    } else {
      await decodeImage(objectUrl)
    }
    return { file, objectUrl }
  } catch {
    URL.revokeObjectURL(objectUrl)
    throw new Error('invalid')
  }
}

export function getPhotoErrorKey(error: unknown): PhotoError {
  return error instanceof Error && (error.message === 'type' || error.message === 'size' || error.message === 'invalid')
    ? error.message
    : 'invalid'
}
