import prisma from "../prisma/client.js";

export const listarLivros = async (req, res) => {
  const livros = await prisma.livro.findMany({ include: { autor: true } });
  res.json(livros);
}

export const criarLivros = async (req, res) => {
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
}