export interface ParsedYouTubeSource {
  videoId?: string;
  playlistId?: string;
  normalizedUrl: string;
}

const VALID_ID_RE = /^[a-zA-Z0-9_-]{6,64}$/;

/**
 * Parse a YouTube or YouTube Music song/playlist URL into videoId and/or playlistId.
 */
export function parseYouTubeUrl(rawInput: string): ParsedYouTubeSource | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  let url: URL;
  try {
    url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  const isYouTubeHost =
    host === 'youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'music.youtube.com' ||
    host === 'youtu.be';

  if (!isYouTubeHost) return null;

  let videoId: string | undefined;
  let playlistId: string | undefined;

  const listParam = url.searchParams.get('list');
  if (listParam && VALID_ID_RE.test(listParam)) {
    playlistId = listParam;
  }

  if (host === 'youtu.be') {
    const seg = url.pathname.split('/').filter(Boolean)[0];
    if (seg && VALID_ID_RE.test(seg)) {
      videoId = seg;
    }
  } else {
    const vParam = url.searchParams.get('v');
    if (vParam && VALID_ID_RE.test(vParam)) {
      videoId = vParam;
    } else if (url.pathname.startsWith('/shorts/')) {
      const seg = url.pathname.split('/').filter(Boolean)[1];
      if (seg && VALID_ID_RE.test(seg)) {
        videoId = seg;
      }
    } else if (url.pathname.startsWith('/embed/')) {
      const seg = url.pathname.split('/').filter(Boolean)[1];
      if (seg && VALID_ID_RE.test(seg)) {
        videoId = seg;
      }
    }
  }

  if (!videoId && !playlistId) return null;

  return {
    videoId,
    playlistId,
    normalizedUrl: url.toString(),
  };
}
