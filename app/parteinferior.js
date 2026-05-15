import ListaDeComentarios from "./listadecomentarios"; 
import Prompt from "./prompt"

export default function ParteInferior(props){
    const editando = props.editando    
    if(!editando){
        return(
            <ListaDeComentarios comentarios={props.comentarios} />
        )
    }else{
        return(
            <Prompt />
    )
}
}
    