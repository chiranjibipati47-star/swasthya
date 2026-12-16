// A simple lock screen. GitHub Pages sites are public, so this only keeps
// casual visitors out. It is NOT real security. No personal data is stored.
// To change the password: put the SHA-256 hash of the new password here.
const PASSWORD_SHA256 = 'd7f969d395f8973e8c89542568efe8ba3a4014cfea440b99eb335ba2ad45abae';
const KEY = 'swasthya-unlocked';

export const isUnlocked = () => localStorage.getItem(KEY) === PASSWORD_SHA256;

export async function tryUnlock(password: string): Promise<boolean> {
  const bytes = new TextEncoder().encode(password.trim());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  if (hex !== PASSWORD_SHA256) return false;
  localStorage.setItem(KEY, PASSWORD_SHA256);
  return true;
}

export const lock = () => localStorage.removeItem(KEY);
