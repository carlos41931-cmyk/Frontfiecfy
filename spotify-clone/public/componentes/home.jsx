import { useEffect, useState } from 'react'
import api from '../services/api'
import MusicCard from '../components/MusicCard'
import Skeleton from '../components/Skeleton'

function Home() {

  const [musicas, setMusicas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  useEffect(() => {

    async function buscarMusicas() {

      try {
        const resposta = await api.get('/musicas')

        setMusicas(resposta.data)

      } catch (error) {
        setErro(true)

      } finally {
        setCarregando(false)
      }
    }

    buscarMusicas()

  }, [])

  return (
    <main className="min-h-screen bg-zinc-950 p-6">

      <h1 className="mb-6 text-3xl font-bold">
        Suas músicas
      </h1>

      {carregando ? (

        <Skeleton />

      ) : erro ? (

        <p className="text-red-400">
          Não foi possível carregar as músicas.
        </p>

      ) : musicas.length === 0 ? (

        <p>Nenhuma música encontrada.</p>

      ) : (

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">

          {musicas.map((musica) => (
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

export default Home