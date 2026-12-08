import { createContext, useContext, useRef, useState } from 'react'

const PlayerContext = createContext()

export function PlayerProvider({ children }) {

  const [musicaAtual, setMusicaAtual] = useState(null)
  const [tocando, setTocando] = useState(false)

  const audioRef = useRef(null)

  function tocarMusica(musica) {
    setMusicaAtual(musica)
    setTocando(true)
  }

  function alternarPlay() {
    const audio = audioRef.current

    if (!audio || !musicaAtual) return

    if (audio.paused) {
      audio.play()
        .then(() => setTocando(true))
        .catch(() => setTocando(false))
    } else {
      audio.pause()
      setTocando(false)
    }
  }

  return (
    <PlayerContext.Provider value={{
      musicaAtual,
      tocando,
      audioRef,
      tocarMusica,
      alternarPlay
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  return useContext(PlayerContext)
}