import prisma from "../prisma/client.js";

export const buscarCliente = async (req, res) => {
  const clientes = await prisma.cliente.findMany();
  res.json(clientes);
}

export const criarCliente = async (req, res) => {
  const { nome, email, endereco } = req.body;
  const cliente = await prisma.cliente.create({
    data: { nome, email, endereco },
  });
  res.json(cliente);
}

export const atualizarDadosCliente = async (req, res) => {
    const { id } = req.params;
    const dados = req.body

    const cliente = await prisma.cliente.update({
        where: {id: Number(id)},
        data: dados,
    })

    res.json(cliente)
}

