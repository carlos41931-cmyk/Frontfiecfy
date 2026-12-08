
import { usePlayer } from '../context/PlayerContext'
import LikeButton from './LikeButton'

function MusicCard({ musica }) {

  const { tocarMusica } = usePlayer()

  return (
    <div className="rounded-lg bg-zinc-900 p-4 transition hover:bg-zinc-800">

      <img
        src={musica.imagem}
        alt={musica.nome}
        className="mb-3 aspect-square w-full rounded-lg object-cover"
      />

      <div className="flex items-center justify-between">

        <div>
          <h3 className="font-bold">
            {musica.nome}
          </h3>

          <p className="text-sm text-zinc-400">
            {musica.artista}
          </p>
        </div>

        <LikeButton musica={musica} />

      </div>

      <button
        onClick={() => tocarMusica(musica)}
        className="mt-3 rounded-full bg-green-500 px-5 py-2 font-bold text-black"
      >
        Tocar
      </button>

    </div>
  )
}

export default MusicCard
import { useState, useEffect } from "react";

function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [tempoAtual, setTempoAtual] = useState(0);

    const duracao = 180; // 3 minutos

    useEffect(() => {
        if (isPlaying) {
            const intervalo = setInterval(() => {
                setTempoAtual((tempo) => {
                    if (tempo >= duracao) {
                        setIsPlaying(false);
                        return 0;
                    }

                    return tempo + 1;
                });
            }, 1000);

            return () => clearInterval(intervalo);
        }
    }, [isPlaying]);

    const progresso = (tempoAtual / duracao) * 100;

    function formatarTempo(segundos) {
        const minutos = Math.floor(segundos / 60);
        const segundosRestantes = segundos % 60;

        return `${minutos}:${segundosRestantes
            .toString()
            .padStart(2, "0")}`;
    }

    return (
        <div className="bg-gray-900 text-white p-6 rounded-xl w-80">

            <h2 className="text-xl font-bold mb-4">
                Minha Música
            </h2>

            {/* Barra de progresso */}
            <div
                className="w-full bg-gray-600 h-2 rounded-full cursor-pointer mb-2"
                onClick={(e) => {
                    const largura = e.currentTarget.getBoundingClientRect().width;
                    const clique = e.nativeEvent.offsetX;
                    const novoTempo = (clique / largura) * duracao;

                    setTempoAtual(novoTempo);
                }}
            >
                <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${progresso}%` }}
                ></div>
            </div>

            {/* Tempo */}
            <div className="flex justify-between text-sm text-gray-400 mb-4">
                <span>{formatarTempo(tempoAtual)}</span>
                <span>{formatarTempo(duracao)}</span>
            </div>

            {/* Botão */}
            <div className="flex justify-center">
                <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full"
                >
                    {isPlaying ? "⏸ Pausar" : "▶ Tocar"}
                </button>
            </div>

        </div>
    );
}

export default MusicPlayer;