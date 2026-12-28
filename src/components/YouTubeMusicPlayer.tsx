import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Headphones,
  ListMusic,
  Music,
  Pause,
  Play,
  Plus,
  SkipForward,
  Square,
  Trash2,
} from 'lucide-react';
import type { SavedPlaylist } from '../utils/storage';
import { parseYouTubeUrl } from '../utils/youtube';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  nextVideo: () => void;
  loadVideoById: (videoId: string) => void;
  loadPlaylist: (opts: { list: string; listType: 'playlist' }) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      height?: string | number;
      width?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

/** Opt-in loader: ONLY invoked after the user presses Play. */
function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error('YouTube IFrame API failed to initialize.'));
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Could not reach YouTube IFrame API (offline or blocked).'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

interface ActiveTrack {
  title: string;
  videoId?: string;
  playlistId?: string;
}

interface YouTubeMusicPlayerProps {
  playlists: SavedPlaylist[];
  onSavePlaylist: (playlist: SavedPlaylist) => void;
  onDeletePlaylist: (id: string) => void;
  /** True when the user is currently viewing the Music tab */
  isMusicTabActive: boolean;
}

/**
 * Mounted at the root layout level so YouTube IFrame playback continues uninterrupted
 * while switching between Mon–Sun days, Workout, Warm Up, and Sciatica tabs.
 * Completely opt-in: loads ZERO scripts or iframes until the user presses Play.
 */
export function YouTubeMusicPlayer({
  playlists,
  onSavePlaylist,
  onDeletePlaylist,
  isMusicTabActive,
}: YouTubeMusicPlayerProps) {
  const [urlInput, setUrlInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [activeTrack, setActiveTrack] = useState<ActiveTrack | null>(null);
  const [drawerExpanded, setDrawerExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerInstanceRef = useRef<YTPlayerInstance | null>(null);

  // Create or update YT.Player ONLY when user has opted in by starting a track
  useEffect(() => {
    if (!activeTrack) {
      if (playerInstanceRef.current) {
        try {
          playerInstanceRef.current.destroy();
        } catch {
          // ignore
        }
        playerInstanceRef.current = null;
      }
      setPlayerReady(false);
      setIsPlaying(false);
      setApiError(null);
      return;
    }

    let cancelled = false;
    setApiError(null);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerHostRef.current) return;

        // If player already exists, switch track cleanly without remounting
        if (playerInstanceRef.current) {
          if (activeTrack.playlistId && !activeTrack.videoId) {
            playerInstanceRef.current.loadPlaylist({
              list: activeTrack.playlistId,
              listType: 'playlist',
            });
          } else if (activeTrack.videoId) {
            playerInstanceRef.current.loadVideoById(activeTrack.videoId);
          }
          setIsPlaying(true);
          return;
        }

        const playerVars: Record<string, string | number> = {
          autoplay: 1,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
        };
        if (activeTrack.playlistId) {
          playerVars.listType = 'playlist';
          playerVars.list = activeTrack.playlistId;
        }

        const mountEl = document.createElement('div');
        playerHostRef.current.innerHTML = '';
        playerHostRef.current.appendChild(mountEl);

        playerInstanceRef.current = new YT.Player(mountEl, {
          width: '100%',
          height: 180,
          videoId: activeTrack.videoId,
          playerVars,
          events: {
            onReady: () => {
              if (cancelled) return;
              setPlayerReady(true);
              setIsPlaying(true);
            },
            onStateChange: (e) => {
              if (cancelled) return;
              if (e.data === 1) setIsPlaying(true);
              else if (e.data === 2 || e.data === 0) setIsPlaying(false);
            },
          },
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setApiError(err instanceof Error ? err.message : 'Unable to load YouTube Player.');
      });

    return () => {
      cancelled = true;
    };
  }, [activeTrack]);

  // Clean up on root unmount
  useEffect(() => {
    return () => {
      if (playerInstanceRef.current) {
        try {
          playerInstanceRef.current.destroy();
        } catch {
          // ignore
        }
        playerInstanceRef.current = null;
      }
    };
  }, []);

  const handlePlayFromInput = () => {
    const parsed = parseYouTubeUrl(urlInput);
    if (!parsed) {
      setErrorMsg('Paste a valid YouTube or YouTube Music song or playlist URL.');
      return;
    }
    setErrorMsg(null);
    const label =
      titleInput.trim() ||
      (parsed.playlistId ? 'Workout Playlist' : 'Workout Track');
    setActiveTrack({
      title: label,
      videoId: parsed.videoId,
      playlistId: parsed.playlistId,
    });
    setIsPlaying(true);
  };

  const handleSaveFromInput = () => {
    const parsed = parseYouTubeUrl(urlInput);
    if (!parsed) {
      setErrorMsg('Paste a valid YouTube or YouTube Music URL before saving.');
      return;
    }
    setErrorMsg(null);
    const label =
      titleInput.trim() ||
      (parsed.playlistId ? `Playlist #${playlists.length + 1}` : `Track #${playlists.length + 1}`);

    onSavePlaylist({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: label,
      url: parsed.normalizedUrl,
      videoId: parsed.videoId,
      playlistId: parsed.playlistId,
    });
    setUrlInput('');
    setTitleInput('');
  };

  const handlePlaySaved = (pl: SavedPlaylist) => {
    setErrorMsg(null);
    setActiveTrack({
      title: pl.title,
      videoId: pl.videoId,
      playlistId: pl.playlistId,
    });
    setIsPlaying(true);
  };

  const handleTogglePlayPause = () => {
    const player = playerInstanceRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      player.playVideo();
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    playerInstanceRef.current?.nextVideo();
  };

  const handleStopAndRelease = () => {
    setActiveTrack(null);
    setDrawerExpanded(false);
  };

  const showExpandedPanel = isMusicTabActive || drawerExpanded;

  return (
    <>
      {/* Full Music Manager UI when on Music tab OR when floating mini-player drawer is expanded */}
      <section
        className={`music-root-container ${
          isMusicTabActive
            ? 'in-tab'
            : activeTrack
              ? 'floating-mini'
              : 'hidden-idle'
        }`}
        data-testid="music-player-root"
      >
        {/* Persistent Compact Mini-Player Header Bar (visible across all tabs once active, or collapsible on Music tab) */}
        {activeTrack && !isMusicTabActive && (
          <div className="mini-player-bar" data-testid="persistent-mini-player">
            <button
              type="button"
              className="mini-player-info"
              onClick={() => setDrawerExpanded((e) => !e)}
              aria-expanded={drawerExpanded}
              data-testid="mini-player-expand-btn"
            >
              <div className="mini-player-icon">
                <Music size={16} />
              </div>
              <div style={{ minWidth: 0, textAlign: 'left' }}>
                <div className="mini-player-title">{activeTrack.title}</div>
                <div className="mini-player-sub">
                  {playerReady ? (isPlaying ? 'Playing' : 'Paused') : 'Loading YouTube…'}
                </div>
              </div>
              {drawerExpanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
            </button>

            <div className="mini-player-actions">
              <button
                type="button"
                className="icon-btn"
                style={{ width: 40, height: 40 }}
                onClick={handleTogglePlayPause}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                data-testid="mini-player-play-pause"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              {activeTrack.playlistId && (
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 40, height: 40 }}
                  onClick={handleNext}
                  aria-label="Next track"
                >
                  <SkipForward size={16} />
                </button>
              )}
              <button
                type="button"
                className="icon-btn"
                style={{ width: 40, height: 40, color: 'var(--accent-danger)' }}
                onClick={handleStopAndRelease}
                aria-label="Stop music and release audio"
                data-testid="mini-player-stop"
              >
                <Square size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Persistent YouTube IFrame mount point: stays mounted in DOM whenever activeTrack !== null */}
        {activeTrack && (
          <div
            className={`yt-iframe-shell ${showExpandedPanel ? 'expanded' : 'collapsed-audio'}`}
            data-testid="yt-iframe-shell"
          >
            <div ref={playerHostRef} className="yt-iframe-host" />
            {apiError && <p className="music-error">{apiError}</p>}
          </div>
        )}

        {/* Full Playlist Manager & Paste URL UI */}
        {showExpandedPanel && (
          <div className="music-panel-body">
            <div className="surface-card-header">
              <div>
                <p className="section-label" style={{ marginBottom: 2 }}>
                  Audio-Safe Companion
                </p>
                <h2 className="section-title">YouTube Music & Playlists</h2>
              </div>
              <span className="pill-badge success">
                <Headphones size={13} />
                <span>Opt-in Only</span>
              </span>
            </div>

            <p className="section-desc" style={{ marginTop: 4 }}>
              Using the native YouTube Music app in the background? Leave this idle—Gym Buddy never
              loads or auto-plays audio unless you press Play below.
            </p>

            {activeTrack && isMusicTabActive && (
              <div className="active-now-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
                    NOW ACTIVE (PERSISTS ACROSS TABS)
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{activeTrack.title}</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-compact"
                    onClick={handleTogglePlayPause}
                  >
                    {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-soft btn-compact"
                    onClick={handleStopAndRelease}
                    data-testid="music-stop-btn"
                  >
                    <Square size={13} />
                    <span>Stop</span>
                  </button>
                </div>
              </div>
            )}

            <div className="music-form">
              <input
                type="url"
                className="music-input"
                placeholder="Paste YouTube or YouTube Music song/playlist URL…"
                aria-label="YouTube or YouTube Music URL"
                data-testid="music-url-input"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
              />
              <input
                type="text"
                className="music-input"
                placeholder="Playlist name (optional, e.g. Upper Push Hype)"
                aria-label="Playlist name"
                data-testid="music-title-input"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
              />
              {errorMsg && (
                <p className="music-error" role="alert">
                  {errorMsg}
                </p>
              )}
              <div className="modal-actions" style={{ marginTop: 2 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePlayFromInput}
                  data-testid="music-play-url-btn"
                >
                  <Play size={16} />
                  <span>Play Now</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleSaveFromInput}
                  data-testid="music-save-playlist-btn"
                >
                  <Plus size={16} />
                  <span>Save Favorite</span>
                </button>
              </div>
            </div>

            <div className="saved-playlists-section">
              <div className="surface-card-header" style={{ marginBottom: 8 }}>
                <p className="section-label" style={{ margin: 0 }}>
                  Saved Workout Playlists ({playlists.length})
                </p>
                <ListMusic size={15} style={{ color: 'var(--text-secondary)' }} />
              </div>

              {playlists.length === 0 ? (
                <p className="section-desc" style={{ margin: 0 }}>
                  No saved playlists yet. Paste any YouTube Music or YouTube playlist link above and
                  tap Save Favorite.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {playlists.map((pl) => (
                    <div
                      key={pl.id}
                      className="saved-playlist-row"
                      data-testid={`saved-playlist-${pl.id}`}
                    >
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div className="saved-playlist-title">{pl.title}</div>
                        <div className="saved-playlist-meta">
                          {pl.playlistId ? 'Playlist' : 'Track'} · {pl.url}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-compact"
                        onClick={() => handlePlaySaved(pl)}
                        data-testid="saved-playlist-play-btn"
                      >
                        <Play size={14} />
                        <span>Play</span>
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ width: 40, height: 40, color: 'var(--accent-danger)' }}
                        onClick={() => onDeletePlaylist(pl.id)}
                        aria-label={`Delete ${pl.title}`}
                        data-testid="saved-playlist-delete-btn"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
