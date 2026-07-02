'use client'

import Image from "next/image";
import styles from "./page.module.css";

// Componentes

import Caixa from "./caixa"; 
import Bg from "./bg"; 
import BotaoEscrever from "./botaoescrever"; 
import ParteInferior from './parteinferior'
import BotaoLogin from './botaologin'


// Hooks
import { useState, useEffect } from "react";


// Auxiliares
import { GetStateData } from "./Auxiliares/GetStateData";

// Ações (Server Side)
import { getComentarios, getColetadas, getFiltradas } from "./Db";

export default function Home() {

  const {time, dataHoje} = GetStateData() 


  // Estados
  const [tema,setTema] = useState("Tema Default")
  const [fase,setFase] = useState(now.getHours() < 12 ? "deposito" : "comentario")
  const [tempo,setTempo] = useState(time)
  const [data,setData] = useState(dataHoje) // String no formato DD/MM/Y
  const [editando,setEditando] = useState(false)

  // Estados Db
  const [coletadas,setColetadas] = useState(getColetadas())
  const [filtradas,setFiltradas] = useState(getFiltradas())
  const [comentarios,setComentarios] = useState(getComentarios())
  
  const [texto,setTexto] = useState("Textinho placeholder, sem estado")  
  const [remetente,setRemetente] = useState("Anônimo")

  // Funções para os estados

  function atualizarHorário(){
    if(now.getHours() < 12){
      setTempo(`${12 - now.getHours()}:${60 - now.getMinutes()}:${60 - now.getSeconds()}`)
      setFase("deposito")
    }else{

      // ESTE CÓDIGO É FALHO, PRECISO TOCAR A ANIMAÇÃO POR UM SINAL DO SERVER OU ALGO DO TIPO, NÃO DEPENDENDO DA MÁQUINA DE ESTADOS ESTAR NUM PONTO TÃO ESPECÍFICO

      setFase("comentario")
    }
  }
  // O período de fim de depósito é 12:00:00.

  function escreverHandler(){
    setEditando(!editando)
  }

  // UseEffect

  useEffect(() => {
    // Define um intervalo, executa e apaga ele a cada segundo
    const interval = setInterval(() => {
            atualizarHorário()
            console.log("segundo")
        }, 1000);
    return () => clearInterval(interval); 
  }, [tempo]);

  // Retorno

  return (
    
    <div className={styles.page}>
      <Bg />
      <main className={styles.main}>
        <header className={styles.header}>
          <div></div>
          <h1>{tema}</h1>
          <BotaoLogin />
        </header>
        <div className={styles.aside}>
          Nosso calendário fica aqui.
        </div>
        <div className={styles.middle}>
          <Caixa fase={fase} tempo={tempo} texto={texto} remetente={remetente} className={styles.box}
           editando={editando} coletadas={coletadas} filtradas={filtradas} />
          <ParteInferior comentarios = {comentarios} editando={editando}/>
        </div>
      </main>
      <BotaoEscrever fase={fase} clickHandler={escreverHandler} editando={editando}/>
      <span className="data">
        {data}
      </span>
    </div>
    
  );
}
