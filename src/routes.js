import { Router } from "express";
import { atualizarDadosCliente, buscarCliente, criarCliente } from "./controllers/clientsController.js";
import { criarAutor, listarAutor } from "./controllers/autorController.js";
import { criarLivros, listarLivros } from "./controllers/livroController.js";
import { criarEmprestimo, listarEmprestimos } from "./controllers/emprestimoController.js";

export const routes = Router()

// Buscar todos os clientes
routes.get("/clientes", buscarCliente );

// Criar um cliente
routes.post("/clientes", criarCliente);

// Atualizar dados do cliente
routes.put("/clientes/:id", atualizarDadosCliente)

// Criar um autor
routes.post("/autor", criarAutor);

// Listar todos os autores
routes.get("/autor", listarAutor)

// Listar livros
routes.get("/livros", listarLivros);

// Criar livro
routes.post("/livros", criarLivros);

// listar emprestimos
routes.get("/emprestimos", listarEmprestimos);

// Criar
routes.post("/emprestimos", criarEmprestimo)