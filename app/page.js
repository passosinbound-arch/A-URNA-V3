'use client'

import Image from "next/image";
import styles from "./page.module.css";

import Caixa from "./caixa"; 
import Bg from "./bg"; 
import BotaoEscrever from "./botaoescrever"; 
import ParteInferior from './parteinferior'
import BotaoLogin from './botaologin'


import { useState, useEffect } from "react";

export default function Home() {
  let now = new Date();
  let time = `${12 - now.getHours()}:${60 - now.getMinutes()}:${60 - now.getSeconds()}`
  let dataHoje = now.getDate() + "/" + (now.getMonth() + 1) + "/" +now.getFullYear()
  const [data,setData] = useState(dataHoje) // String no formato DD/MM/Y
  const [editando,setEditando] = useState(false)

  const [coletadas,setColetadas] = useState(10)
  const [filtradas,setFiltradas] = useState(1)
  const [texto,setTexto] = useState("Textinho placeholder, sem estado")
  const [remetente,setRemetente] = useState("Anônimo")

  const [comentarios,setComentarios] = useState([
    {
    id : 1,  
    pessoa : "Pessoa Placeholder",
    foto : null,
    comentario : "Comentario placeholder"}
  ])

  const [tema,setTema] = useState("Tema Default")
  const [fase,setFase] = useState(now.getHours() < 12 ? "deposito" : "comentario")
  const [tempo,setTempo] = useState(time)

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

  useEffect(() => {
    // Define um intervalo, executa e apaga ele a cada segundo
    const interval = setInterval(() => {
            atualizarHorário()
            console.log("segundo")
        }, 1000);
    return () => clearInterval(interval); 
  }, [tempo]);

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
          <Caixa fase={fase} tempo={tempo} texto={texto} remetente={remetente} className={styles.box} editando={editando} />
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
