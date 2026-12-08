import { Link } from "react-router-dom";
import "./App.css";

function Cadastro() {
    return (
        <div className="container">
            <form className="formulario">
                <h1>Cadastro</h1>

                <label>Nome</label>
                <input 
                    type="text" 
                    placeholder="Digite seu nome"
                />

                <label>Email</label>
                <input 
                    type="email" 
                    placeholder="Digite seu email"
                />

                <label>Senha</label>
                <input 
                    type="password" 
                    placeholder="Digite sua senha"
                />

                <button type="submit">Cadastrar</button>

                <p>Já possui uma conta?</p>

                <Link to="/">
                    Voltar para o login
                </Link>
            </form>
        </div>
    );
}

export default Cadastro;