export function createLocalId(prefix: string): string {
  const webCrypto = globalThis.crypto

  if (typeof webCrypto?.randomUUID === 'function') {
    return `${prefix}-${webCrypto.randomUUID()}`
  }

  if (typeof webCrypto?.getRandomValues === 'function') {
    const values = new Uint32Array(2)
    webCrypto.getRandomValues(values)
    return `${prefix}-${Date.now().toString(36)}-${values[0].toString(36)}-${values[1].toString(36)}`
  }

  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}
