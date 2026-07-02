export default function ListaDeComentarios(props){
    const fase = props.fase
    const comentarios = props.comentarios
    // Este cara sempre existe, acontece que na fase:
    // de deposito, ele não é renderizado
    // de comentar, ele contém os comentários
    if(fase == "deposito"){
        // Não retorna algo
    }else{
        return(
            <div className="lista-comentarios">
            {comentarios.map(({id,pessoa,foto, comentario})=>{
                            return(
                                <div key={id} className="comentario">
                                    <img src={null}/>
                                    <div>
                                        <p>{pessoa}</p>
                                        <p>{comentario}</p>
                                    </div>
                                </div>
                            )
                        })}
            </div>
            
        )
    }
    
}