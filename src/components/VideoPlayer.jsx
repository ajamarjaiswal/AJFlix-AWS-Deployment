import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipForward,
  Subtitles,
  Settings,
  ArrowLeft,
} from 'lucide-react'

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2]

export default function VideoPlayer({ src, title, onProgress, onNext, startAt = 0 }) {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const hideTimer = useRef(null)

  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [speedMenuOpen, setSpeedMenuOpen] = useState(false)
  const [subtitlesOn, setSubtitlesOn] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onTime = () => {
      setCurrent(v.currentTime)
      if (v.duration) onProgress?.((v.currentTime / v.duration) * 100)
    }
    const onMeta = () => {
      setDuration(v.duration)
      if (startAt) v.currentTime = (startAt / 100) * v.duration
    }
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('loadedmetadata', onMeta)
    return () => {
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('loadedmetadata', onMeta)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  function toggleMute() {
    const v = videoRef.current
    v.muted = !v.muted
    setMuted(v.muted)
  }

  function changeVolume(e) {
    const val = parseFloat(e.target.value)
    videoRef.current.volume = val
    videoRef.current.muted = val === 0
    setVolume(val)
    setMuted(val === 0)
  }

  function seek(e) {
    const val = parseFloat(e.target.value)
    videoRef.current.currentTime = val
    setCurrent(val)
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.()
      setFullscreen(true)
    } else {
      document.exitFullscreen?.()
      setFullscreen(false)
    }
  }

  function changeSpeed(s) {
    videoRef.current.playbackRate = s
    setSpeed(s)
    setSpeedMenuOpen(false)
  }

  function fmt(t) {
    if (!isFinite(t)) return '0:00'
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  function resetHideTimer() {
    setShowControls(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setShowControls(false), 3000)
  }

  useEffect(() => {
    resetHideTimer()
    return () => clearTimeout(hideTimer.current)
  }, [])

  return (
    <div
      ref={containerRef}
      onMouseMove={resetHideTimer}
      className="relative w-full h-screen bg-black group/player"
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-contain bg-black"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        autoPlay
      />

      {subtitlesOn && (
        <div className="absolute bottom-24 left-0 right-0 text-center pointer-events-none">
          <span className="bg-black/70 text-white text-sm px-3 py-1 rounded">Sample subtitle track</span>
        </div>
      )}

      <div
        className={`absolute inset-0 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-4 sm:p-6 flex items-center gap-4">
          <button onClick={() => navigate(-1)} aria-label="Back" className="text-white hover:text-white/70">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-white font-medium text-lg truncate">{title}</h1>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 sm:p-6">
          <input
            type="range"
            min={0}
            max={duration || 0}
            value={current}
            onChange={seek}
            className="w-full h-1.5 accent-ember-bright cursor-pointer mb-3"
          />
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-4">
              <button onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
              </button>
              <button onClick={onNext} aria-label="Next episode" className="hidden sm:inline-flex">
                <SkipForward size={20} />
              </button>
              <div className="flex items-center gap-2 group/vol">
                <button onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
                  {muted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={changeVolume}
                  className="w-0 group-hover/vol:w-20 transition-all duration-300 accent-white h-1"
                />
              </div>
              <span className="text-xs text-white/70 tabular-nums hidden sm:inline">
                {fmt(current)} / {fmt(duration)}
              </span>
            </div>

            <div className="flex items-center gap-4 relative">
              <button
                onClick={() => setSubtitlesOn((s) => !s)}
                aria-label="Toggle subtitles"
                className={subtitlesOn ? 'text-ember-bright' : ''}
              >
                <Subtitles size={20} />
              </button>
              <div className="relative">
                <button onClick={() => setSpeedMenuOpen((s) => !s)} aria-label="Playback speed">
                  <Settings size={20} />
                </button>
                {speedMenuOpen && (
                  <div className="absolute bottom-8 right-0 bg-void-soft border border-void-line rounded-md py-1 w-24 shadow-xl">
                    {SPEEDS.map((s) => (
                      <button
                        key={s}
                        onClick={() => changeSpeed(s)}
                        className={`w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 ${s === speed ? 'text-ember-bright' : 'text-white'}`}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={toggleFullscreen} aria-label="Fullscreen">
                {fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
