import { PrismaClient } from "../generated/prisma/index.js";
import express from "express";

const prisma = new PrismaClient()
const app = express();
app.use(express.json());

// Buscar todos os clientes
app.get("/clientes", async (req, res) => {
  const clientes = await prisma.cliente.findMany();
  res.json(clientes);
});

// Criar um cliente
app.post("/clientes", async (req, res) => {
  const { nome, email, endereco } = req.body;
  const cliente = await prisma.cliente.create({
    data: { nome, email, endereco },
  });
  res.json(cliente);
});

// Criar um autor
app.post("/autor", async (req, res) => {
  const { nome, nacionalidade, dataNascimento } = req.body;
  try {
    const autor = await prisma.autor.create({
      data: {
        nome,
        nacionalidade,
        data_nascimento: new Date(dataNascimento),
      },
    });
    res.status(201).json(autor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar autor!" });
  }
});

// Listar todos os autores
app.get("/autor", async (req, res) => {
  const autores = await prisma.autor.findMany()
  res.json(autores);
})

// Listar livros
app.get("/livros", async (req, res) => {
  const livros = await prisma.livro.findMany({ include: { autor: true } });
  res.json(livros);
});

// Criar livro
app.post("/livros", async (req, res) => {
  const { titulo, anoPublicacao, quantidade, autor_id } = req.body;
  try {
    const livro = await prisma.livro.create({
      data: {
        title: titulo,
        ano_publicacao: anoPublicacao,
        quantidade,
        autor_id,
      },
    });
    res.status(201).json(livro);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar livro!" });
  }
});

app.get("/emprestimos", async (req, res) => {
  const emprestimo = await prisma.emprestimo.findMany({ include: { livros: true } });
  res.json(emprestimo);
});

app.post("/emprestimos", async (req, res) => {
  const {cliente_id, data_devolucao, livros} = req.body

  const emprestimos = await prisma.emprestimo.create({
    data: {
      cliente_id,
      data_devolucao: new Date(data_devolucao),
      status: "Em dias",
      livros: {
        create: livros.map((livro_id) => ({livro_id}))
      }
    },
    include: {livros: true}
  })

  res.json(emprestimos)
})

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
