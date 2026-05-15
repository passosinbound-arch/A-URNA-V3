import { use, useState } from "react"

export default function BotaoLogin(props){
    const fase = props.fase
    const editando = props.editando


    // depois eu movo os estados se precisar
    const [login,setLogin] = useState("")
    const [senha,setSenha] = useState("")
    const [status,setStatus] = useState("")

    const [visivel,setVisivel] = useState(false)

    function autenticar(){
        setStatus("Verificando credenciais...")

        if(login == "Login" && senha == "senha"){
            setStatus("Credenciais válidas")
        }else{
            setStatus("Credenciais inválidas!")
        }
    }

    function alterarVisibilidade(){
        setVisivel(!visivel)
    }

    return(
        <div className="botao-login-container">
            <button className="botao-login" onClick={alterarVisibilidade}>    
                <img src="" />
                <div className={(visivel ? "inputs visivel" : "inputs")}>
                    <div className="triangle"></div>
                    <div>
                        <div className="form-section">
                            <span>Nome de usuário</span>
                            <input type="text" value={login} onChange={(e)=>setLogin(e.value)}></input>
                        </div>
                        <div className="form-section">
                            <span>Senha</span>
                            <input type="text" value={senha} onChange={(e)=>setLogin(e.value)}></input>
                        </div>
                        <button className="confirmar" onClick={autenticar}>Confirmar</button>
                        <span>{status}</span>
                    </div>
                </div>
            </button>
        </div>
        
    )
}