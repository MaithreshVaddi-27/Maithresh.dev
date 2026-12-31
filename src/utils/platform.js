/**
 * Return the OS-appropriate primary command-palette shortcut label.
 * Matches Astryx `useHotkeys('mod+k')`, which binds Meta+K on Apple platforms
 * and Ctrl+K on Windows, Linux, and other non-Apple devices.
 */
export function isApplePlatform() {
  if (typeof navigator === 'undefined') return false
  const platform =
    navigator.userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  return /mac|iphone|ipad|ipod/i.test(platform)
}

export function getShortcutLabel(key = 'K') {
  return isApplePlatform() ? `⌘${key}` : `Ctrl+${key}`
}
