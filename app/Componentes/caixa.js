export default function Caixa(props){
    const fase = props.fase
    const depositados = props.depositados
    const filtrados = props.filtrados
    const editando = props.editando

    const texto = props.texto
    const remetente = props.remetente
    
    const classe = "caixa " + (editando ? " comprimido" : "")
    if(fase == "deposito"){
        const tempo = props.tempo 
        return(
            <div className={classe}>
                Faltam {tempo} para finalizar a fase de depósito de cédulas
                {depositados}
                {filtrados}
            </div>
        )
    }else{
        // Fase de comentar...

            //Retornos diferentes baseado se o usuário é anônimo ou não
            if(remetente == "Anônimo"){
                return(
                        <div className={classe + " anonimo"}>
                            <span>Anônimo disse:</span>
                            <p>{texto}</p>
                        </div>
                    )
            }else{
                return(
                        <div className={classe + " nomeado"}>
                            
                        </div>
                    )
            }

        
    }
}