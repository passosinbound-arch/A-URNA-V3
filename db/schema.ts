import { integer, pgTable, varchar, text } from 'drizzle-orm/pg-core';
/*
export const posts = pgTable('posts', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    title: varchar({ length: 255 }).notNull(),
    content: text().notNull().default('')
});
*/
export const usuarios = pgTable('usuarios', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    usuario: varchar({ length: 255 }).notNull(),
    senha: text().notNull().default('')
});

export const comentarios = pgTable('comentarios', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    anonimo: boolean().notNull(),
    id_usuario: integer(),
    comentarios: text().notNull().default('')
});

export const cedulas = pgTable('cedulas', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    anonimo : boolean().notNull(),
    filtrada : boolean().notNull(),
    usuario: varchar({ length: 255 }).notNull(),
    conteúdo: text().notNull().default('')
});