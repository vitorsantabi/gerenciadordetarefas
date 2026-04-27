# ✅ Gerenciador de Tarefas

Aplicação web full-stack para **cadastro e gerenciamento de tarefas**, desenvolvida como desafio técnico do Bootcamp Web Front.

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|------------|
| Front-end | Angular 17 (Standalone Components) |
| Back-end | ASP.NET Core 8 Web API (C#) |
| Banco de dados | SQL Server (LocalDB) |
| ORM | Entity Framework Core 8 |
| Comunicação | REST API com JSON |

---

## 📋 Funcionalidades

- ✅ Listar todas as tarefas
- ✅ Criar nova tarefa
- ✅ Editar tarefa existente
- ✅ Excluir tarefa
- ✅ Filtrar tarefas por status (Todas / Pendente / Concluída)
- ✅ Validação de formulário com mensagens de erro
- ✅ Mensagens de sucesso/erro nas operações
- ✅ Layout responsivo

---

## 🗂️ Estrutura do Projeto

```
GerenciadorTarefas/
├── backend/                     ← ASP.NET Core 8 Web API
│   ├── Controllers/
│   │   └── TarefasController.cs
│   ├── Data/
│   │   └── AppDbContext.cs
│   ├── DTOs/
│   │   └── TarefaDto.cs
│   ├── Models/
│   │   └── Tarefa.cs
│   ├── appsettings.json
│   ├── Program.cs
│   └── GerenciadorTarefas.API.csproj
└── frontend/                    ← Angular 17
    └── src/app/
        ├── components/
        │   ├── task-list/
        │   ├── task-form/
        │   └── task-card/
        ├── models/
        │   └── tarefa.model.ts
        ├── services/
        │   └── tarefa.service.ts
        ├── app.config.ts
        └── app.routes.ts
```

---

## ⚙️ Pré-requisitos

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/) e npm
- [Angular CLI](https://angular.io/cli): `npm install -g @angular/cli`
- **SQL Server LocalDB** — incluso com o Visual Studio. Para verificar: `sqllocaldb info`

---

## 🚀 Como executar

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd GerenciadorTarefas
```

### 2. Back-end (ASP.NET Core)

```bash
cd backend

# Restaurar pacotes
dotnet restore

# Criar e aplicar migrations (cria o banco automaticamente)
dotnet ef migrations add InitialCreate
dotnet ef database update

# Iniciar a API (porta 5000)
dotnet run
```

> A API estará disponível em: **http://localhost:5000**
> Swagger UI: **http://localhost:5000/swagger**

> **Nota:** A migration também é aplicada automaticamente ao iniciar a aplicação (`db.Database.Migrate()` no `Program.cs`). Mas é necessário rodar `dotnet ef migrations add InitialCreate` antes do primeiro `dotnet run`.

### 3. Front-end (Angular)

Abra um **novo terminal**:

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento (porta 4200)
npm start
```

> A aplicação estará disponível em: **http://localhost:4200**

---

## 🔗 Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/tarefas` | Listar todas as tarefas |
| `GET` | `/api/tarefas/{id}` | Buscar tarefa por ID |
| `POST` | `/api/tarefas` | Criar nova tarefa |
| `PUT` | `/api/tarefas/{id}` | Atualizar tarefa |
| `DELETE` | `/api/tarefas/{id}` | Excluir tarefa |

### Exemplo de payload (POST/PUT)

```json
{
  "titulo": "Estudar Angular",
  "descricao": "Estudar standalone components e reactive forms",
  "status": "Pendente"
}
```

---

## 🗃️ Entidade Tarefa

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | int | PK gerado automaticamente |
| `titulo` | string | Título da tarefa (obrigatório, max 200) |
| `descricao` | string | Descrição detalhada |
| `status` | string | `"Pendente"` ou `"Concluída"` |
| `dataCriacao` | DateTime | Gerado automaticamente |

---

## 🔧 Configuração do banco de dados

A string de conexão padrão usa **SQL Server LocalDB**, configurada em `backend/appsettings.json`:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=GerenciadorTarefasDb;Trusted_Connection=True;MultipleActiveResultSets=true"
}
```

Para usar um SQL Server completo, substitua a connection string pela do seu servidor.
