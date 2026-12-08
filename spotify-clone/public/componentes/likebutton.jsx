
import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'
import { toast } from 'react-toastify'

function LikeButton({ musica }) {

  const [curtido, setCurtido] = useState(false)

  useEffect(() => {
    const favoritos = JSON.parse(
      localStorage.getItem('musicasCurtidas') || '[]'
    )

    setCurtido(favoritos.some(item => item.id === musica.id))
  }, [musica.id])

  function alternarCurtida() {
    const favoritos = JSON.parse(
      localStorage.getItem('musicasCurtidas') || '[]'
    )

    if (curtido) {

      const atualizados = favoritos.filter(
        item => item.id !== musica.id
      )

      localStorage.setItem(
        'musicasCurtidas',
        JSON.stringify(atualizados)
      )

      setCurtido(false)
      toast.info('Música removida das curtidas!')

    } else {

      const atualizados = [...favoritos, musica]

      localStorage.setItem(
        'musicasCurtidas',
        JSON.stringify(atualizados)
      )

      setCurtido(true)
      toast.success('Música curtida com sucesso! ❤️')
    }
  }

  return (
    <button
      onClick={alternarCurtida}
      className="rounded-full p-2 transition hover:scale-110"
      title={curtido ? 'Descurtir música' : 'Curtir música'}
    >
      <Heart
        size={23}
        fill={curtido ? '#22c55e' : 'none'}
        color={curtido ? '#22c55e' : '#a1a1aa'}
      />
    </button>
  )
}

export default LikeButton
