export function decodeJwt<T = any>(token: string): T | null {
  try {
    const [, payload] = token.split('.');
    if (!payload) return null;

    const base64 = payload
      .replace(/-/g, '+')
      .replace(/_/g, '/')
      .padEnd(payload.length + (4 - payload.length % 4) % 4, '=');

    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
        .join('')
    );

    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}
