import { useCallback, useEffect, useState } from 'react'
import { audioEngine } from '../services/audioEngine'

export function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false)

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      audioEngine.playClick(440)
      audioEngine.stopAmbient()
      setIsPlaying(false)
    } else {
      audioEngine.playClick(880)
      audioEngine.startAmbient()
      setIsPlaying(true)
    }
  }, [isPlaying])

  useEffect(() => {
    // Cleanup on unmount if playing
    return () => {
      if (audioEngine.getIsPlaying()) {
        audioEngine.stopAmbient()
      }
    }
  }, [])

  return {
    isAudioActive: isPlaying,
    toggleAudio,
  }
}
