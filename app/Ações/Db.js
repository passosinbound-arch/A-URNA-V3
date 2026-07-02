'use server'

import pg from "pg";
import { getConnectionString } from "@netlify/database";

// Esse código é executado?
const connectionString = getConnectionString();

export async function getComentarios(){
    const pool = new pg.Pool({ connectionString: getConnectionString() });
    const res = await pool.query("SELECT * FROM comentarios");

    if(res.rows[0] == null){
        console.log("Não existe banco de dados")
    }
}
export async function enviarComentario({anonimo,usuario,comentario}){
    const pool = new pg.Pool({ connectionString: getConnectionString() });
    const res = await pool.query(`INSERT INTO comentarios VALUES (${anonimo}, ${usuario}, ${comentario})`);
}

export async function getEnviados(){
    const pool = new pg.Pool({ connectionString: getConnectionString() });
    const res = await pool.query("SELECT COUNT(*) FROM cedulas");

}

export async function getFiltrados(){
    const pool = new pg.Pool({ connectionString: getConnectionString() });
    const res = await pool.query("SELECT COUNT(*) FROM cedulas WHERE filtrado = true");

}

export async function autenticar(usuario,senha){
    const pool = new pg.Pool({connectionString : getConnectionString()})
    const res = await pool.query(`SELECT * FROM usuarios WHERE usuario = ${usuario} AND senha = ${senha}`)

    if(auth){

    }
    const cookie = NovoCookie()

    return cookie
}

export async function criarUsuario(){

}