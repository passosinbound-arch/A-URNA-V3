import {useState} from 'react'

export default function Prompt(){
    const [texto,setTexto] = useState("")

    return(
        <div className="prompt">
            <div classname="prompt-header"></div>
            <div className='prompt-text-container'>
                <textarea value={texto} onChange={(e)=>setTexto(e.value)}/>
            </div>
            <button className='enviar'>Enviar!</button>
        </div>
    )
}