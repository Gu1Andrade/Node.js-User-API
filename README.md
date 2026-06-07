# 🚀 Node.js User API

API REST desenvolvida com **Node.js**, **Express** e **Prisma ORM** para gerenciamento de usuários. O projeto implementa operações CRUD completas e foi criado com o objetivo de praticar conceitos essenciais de desenvolvimento backend, integração com banco de dados e arquitetura de APIs RESTful.

---

## ✨ Funcionalidades

* Criar usuários
* Listar usuários cadastrados
* Atualizar informações de um usuário
* Remover usuários
* Persistência de dados com Prisma ORM
* Comunicação via JSON

---

## 🛠️ Tecnologias

* Node.js
* Express.js
* Prisma ORM
* JavaScript
* REST API
* Banco de Dados Relacional (SQLite/PostgreSQL)

---

## 📂 Estrutura do Projeto

```text
Node.js-User-API/
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── src/
│   └── server.js
│
├── package.json
└── README.md
```

---

## ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/nodejs-user-api.git
```

Acesse a pasta:

```bash
cd nodejs-user-api
```

Instale as dependências:

```bash
npm install
```

Execute as migrations do Prisma:

```bash
npx prisma migrate dev
```

Inicie o servidor:

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

---

## 📌 Endpoints

| Método | Endpoint        | Descrição               |
| ------ | --------------- | ----------------------- |
| POST   | `/usuarios`     | Cria um novo usuário    |
| GET    | `/usuarios`     | Lista todos os usuários |
| PUT    | `/usuarios/:id` | Atualiza um usuário     |
| DELETE | `/usuarios/:id` | Remove um usuário       |

### Exemplo de requisição

```json
{
  "nome": "João Silva",
  "idade": 25,
  "email": "joao@email.com"
}
```

---

## 🎯 Objetivo

Este projeto foi desenvolvido para consolidar conhecimentos em desenvolvimento backend, construção de APIs REST, operações CRUD e integração com banco de dados utilizando Prisma ORM.

---

## 📖 Conceitos Aplicados

* Arquitetura RESTful
* Métodos HTTP (GET, POST, PUT, DELETE)
* Middleware com Express
* ORM com Prisma
* Manipulação de JSON
* Persistência de dados
* Organização de código backend

---

## 👨‍💻 Autor

**Guilherme Andrade**

Projeto desenvolvido para fins de estudo e aperfeiçoamento das habilidades em desenvolvimento backend com Node.js.
