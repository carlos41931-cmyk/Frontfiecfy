import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../services/api'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  const navigate = useNavigate()

  async function fazerLogin(e) {
    e.preventDefault()

    try {
      const resposta = await api.post('/login', {
        email: email,
        password: senha
      })

      localStorage.setItem('token', resposta.data.token)

      toast.success('Login realizado com sucesso!')

      navigate('/')
    } catch (error) {
      toast.error('E-mail ou senha incorretos!')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">

      <form
        onSubmit={fazerLogin}
        className="w-80 rounded-xl bg-zinc-900 p-8"
      >

        <h1 className="mb-6 text-center text-3xl font-bold text-green-500">
          Spotify
        </h1>

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg bg-zinc-800 p-3"
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="mb-5 w-full rounded-lg bg-zinc-800 p-3"
          required
        />

        <button
          type="submit"
          className="w-full rounded-full bg-green-500 p-3 font-bold text-black"
        >
          Entrar
        </button>

      </form>
    </div>
  )
}

export default Login