import { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { setAudioEnabled, sounds } from '../lib/audio'

export default function SoundManager() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    setAudioEnabled(on)
    if (on) sounds.transition()
  }, [on])

  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      aria-label={on ? 'Mute sound' : 'Enable sound'}
      title={on ? 'Mute' : 'Sound'}
      className="inline-flex items-center justify-center w-9 h-9 rounded-xl glass-panel text-t-secondary hover:text-t-primary hover:border-t-strong transition-all cursor-pointer"
    >
      {on ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
    </button>
  )
}