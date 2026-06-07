import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();

app.use(express.json());

// Criar usuário
app.post("/usuarios", async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
                nome: req.body.nome,
                idade: req.body.idade,
                email: req.body.email,
            },
        });

        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Listar usuários (com filtros opcionais)
app.get("/usuarios", async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            where: {
                nome: req.query.nome || undefined,
                email: req.query.email || undefined,
                idade: req.query.idade
                    ? Number(req.query.idade)
                    : undefined,
            },
        });

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Atualizar usuário
app.put("/usuarios/:id", async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: {
                id: req.params.id,
            },
            data: {
                nome: req.body.nome,
                idade: req.body.idade,
                email: req.body.email,
            },
        });

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Deletar usuário
app.delete("/usuarios/:id", async (req, res) => {
    try {
        await prisma.user.delete({
            where: {
                id: req.params.id,
            },
        });

        res.status(200).json({
            mensagem: "Usuário deletado com sucesso",
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

