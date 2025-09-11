import prisma from "../prisma/client.js";

export const listarEmprestimos = async (req, res) => {
  const emprestimo = await prisma.emprestimo.findMany({ include: { livros: true } });
  res.json(emprestimo);
}

export const criarEmprestimo = async (req, res) => {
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
}