declare const __BUILD_ID__: string;
export const BUILD_ID = __BUILD_ID__;

/** Reloads the page once if a newer version of the app has been published. */
async function checkForUpdate() {
  if (import.meta.env.DEV) return;
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const { build } = (await res.json()) as { build?: string };
    if (!build || build === BUILD_ID) return;
    // Guard against a reload loop if a cache keeps serving the old page.
    const key = 'swasthya-reloaded-for';
    if (sessionStorage.getItem(key) === build) return;
    sessionStorage.setItem(key, build);
    location.reload();
  } catch {
    // Offline or blocked: keep the current version.
  }
}

export function watchForUpdates() {
  void checkForUpdate();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void checkForUpdate();
  });
}
