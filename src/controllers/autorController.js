import prisma from "../prisma/client.js";

export const criarAutor = async (req, res) => {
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
}

export const listarAutor = async (req, res) => {
  const autores = await prisma.autor.findMany()
  res.json(autores);
}