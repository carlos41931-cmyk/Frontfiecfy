
import { useEffect, useState } from 'react'
import MusicCard from '../components/MusicCard'

function Favoritas() {

  const [favoritas, setFavoritas] = useState([])

  useEffect(() => {

    function carregarFavoritas() {
      const dados = JSON.parse(
        localStorage.getItem('musicasCurtidas') || '[]'
      )

      setFavoritas(dados)
    }

    carregarFavoritas()

  }, [])

  return (
    <main className="min-h-screen bg-zinc-950 p-6">

      <h1 className="mb-6 text-3xl font-bold">
        ❤️ Músicas Curtidas
      </h1>

      {favoritas.length === 0 ? (

        <p className="text-zinc-400">
          Você ainda não curtiu nenhuma música.
        </p>

      ) : (

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

          {favoritas.map(musica => (
            <MusicCard
              key={musica.id}
              musica={musica}
            />
          ))}

        </div>

      )}

    </main>
  )
}

export default Favoritas
