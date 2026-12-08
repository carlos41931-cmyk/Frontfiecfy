import { Link } from 'react-router-dom'
import { Heart, Home } from 'lucide-react'

function Sidebar() {

  return (
    <aside className="hidden md:flex w-60 flex-col bg-black p-5">

      <h1 className="mb-8 text-2xl font-bold text-green-500">
        Spotify
      </h1>

      <Link
        to="/"
        className="mb-5 flex items-center gap-3 text-zinc-300 hover:text-white"
      >
        <Home />
        Início
      </Link>

      <Link
        to="/favoritas"
        className="flex items-center gap-3 text-zinc-300 hover:text-white"
      >
        <Heart />
        Músicas Curtidas
      </Link>

    </aside>
  )
}

export default Sidebar