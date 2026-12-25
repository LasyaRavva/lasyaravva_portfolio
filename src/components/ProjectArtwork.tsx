import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectArtworkProps {
  project: Project;
  compact?: boolean;
  showPlayControl?: boolean;
  isHovered?: boolean;
  autoPlayOnMount?: boolean;
  activeImageIndex?: number;
}

export function ProjectArtwork({
  project,
  compact = false,
  showPlayControl = false,
  isHovered = false,
  autoPlayOnMount = false,
  activeImageIndex = 0,
}: ProjectArtworkProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [localHover, setLocalHover] = useState(false);
  const [manualOverride, setManualOverride] = useState<'play' | 'pause' | null>(null);

  useEffect(() => {
    setLocalHover(false);
    setManualOverride(null);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [project.id]);

  const shouldPlayVideo =
    manualOverride === 'play'
      ? true
      : manualOverride === 'pause'
        ? false
        : autoPlayOnMount || isHovered || localHover;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldPlayVideo) {
      if (video.readyState === 0) {
        video.load();
      }
      video.play().catch(() => {
        // Ignore autoplay rejection if browser restricts playback
      });
    } else {
      video.pause();
    }
  }, [shouldPlayVideo, project.videoUrl]);

  const currentImage =
    project.images[activeImageIndex] ?? project.images[0] ?? '';

  return (
    <div
      onMouseEnter={() => setLocalHover(true)}
      onMouseLeave={() => {
        setLocalHover(false);
        if (manualOverride === 'pause') {
          setManualOverride(null);
        }
      }}
      className="relative h-full w-full overflow-hidden"
      style={{ backgroundColor: project.palette.surface }}
    >
      {/* Supplied Project Screenshot Image (Fallback & Default Resting State) */}
      <img
        src={currentImage}
        alt={`${project.title} preview`}
        loading="lazy"
        className={`h-full w-full object-cover object-top transition-all duration-500 ${
          shouldPlayVideo ? 'scale-[1.02] opacity-0' : 'scale-100 opacity-100'
        }`}
      />

      {/* Live Preview Video — Plays on Hover or Manual Play */}
      <video
        ref={videoRef}
        src={project.videoUrl}
        poster={currentImage}
        muted
        loop
        playsInline
        preload={shouldPlayVideo ? 'auto' : 'metadata'}
        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
          shouldPlayVideo ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Subtle Bottom Vignette for Pill Readability */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D0C0B]/80 via-[#0D0C0B]/30 to-transparent" />

      {/* On-Screen Play / Pause Preview Control */}
      {showPlayControl && !compact && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setManualOverride(shouldPlayVideo ? 'pause' : 'play');
          }}
          aria-label={shouldPlayVideo ? 'Pause preview video' : 'Play preview video'}
          className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#F2ECE1]/25 bg-[#0D0C0B]/75 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#F2ECE1] backdrop-blur-md transition-colors hover:border-[#E06A43]"
        >
          {shouldPlayVideo ? (
            <>
              <Pause className="h-3 w-3 text-[#E06A43]" />
              <span>Playing preview</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3 text-[#7BB09A]" />
              <span>Hover or play video</span>
            </>
          )}
        </button>
      )}

      {!compact && (
        <div className="absolute right-4 bottom-4 z-10 rounded-full border border-[#F2ECE1]/15 bg-[#0D0C0B]/70 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#F2ECE1]/90 backdrop-blur-md">
          {project.category}
        </div>
      )}
    </div>
  );
}
