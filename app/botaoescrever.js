export default function BotaoEscrever(props){
    const fase = props.fase
    const handler = props.clickHandler
    const editando = props.editando
    // Este cara sempre existe, acontece que na fase:
    // de deposito, ela abre o prompt de cédula
    // de comentar, ela abre o prompt de comentário
    return(
        <button className={"botao-escrita" + (!editando?" ":" xis")} onClick={handler}>
            {!editando ? "✍" : "❌"}
        </button>
    )
}