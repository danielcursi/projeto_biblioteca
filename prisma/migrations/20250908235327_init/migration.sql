-- CreateTable
CREATE TABLE "public"."Cliente" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "data_cadastro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Autor" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "nacionalidade" TEXT NOT NULL,
    "data_nascimento" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Autor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Livro" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "ano_publicacao" INTEGER NOT NULL,
    "quantidade" INTEGER NOT NULL DEFAULT 0,
    "autor_id" INTEGER NOT NULL,

    CONSTRAINT "Livro_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Emprestimo" (
    "id" SERIAL NOT NULL,
    "cliente_id" INTEGER NOT NULL,
    "data_emprestimo" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_devolucao" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "Emprestimo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."EmprestimoLivros" (
    "livro_id" INTEGER NOT NULL,
    "emprestimo_id" INTEGER NOT NULL,

    CONSTRAINT "EmprestimoLivros_pkey" PRIMARY KEY ("livro_id","emprestimo_id")
);

-- AddForeignKey
ALTER TABLE "public"."Livro" ADD CONSTRAINT "Livro_autor_id_fkey" FOREIGN KEY ("autor_id") REFERENCES "public"."Autor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Emprestimo" ADD CONSTRAINT "Emprestimo_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."Cliente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."EmprestimoLivros" ADD CONSTRAINT "EmprestimoLivros_livro_id_fkey" FOREIGN KEY ("livro_id") REFERENCES "public"."Livro"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."EmprestimoLivros" ADD CONSTRAINT "EmprestimoLivros_emprestimo_id_fkey" FOREIGN KEY ("emprestimo_id") REFERENCES "public"."Emprestimo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
