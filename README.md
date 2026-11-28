# Sistema de Gerenciamento de Tarefas e Projetos

Projeto incremental desenvolvido para a disciplina de
Desenvolvimento Backend e Frontend.

O sistema permite cadastrar, consultar, editar, atualizar
e excluir tarefas e projetos, utilizando uma API REST
desenvolvida com NestJS e uma interface web.

## Tecnologias utilizadas

### BackEnd

- Node.js
- NestJS
- TypeScript
- API REST
- Persistência em arquivos JSON

### FrontEnd

- HTML5
- CSS3
- JavaScript
- Fetch API

## Funcionalidades

- Cadastro de tarefas e projetos.
- Listagem dos registros cadastrados.
- Edição de tarefas e projetos.
- Alteração de status.
- Exclusão de registros.
- Persistência dos dados após reiniciar o servidor.
- Interface web responsiva.
- Integração entre FrontEnd e BackEnd.

## Estrutura do projeto

```text
data/
  tasks.json
  projects.json

frontend/
  index.html
  style.css
  script.js

src/
  app.module.ts
  main.ts

  tasks/
    dto/
      create-task.dto.ts
      update-task.dto.ts
    tasks.controller.ts
    tasks.service.ts
    tasks.module.ts

  projects/
    dto/
      create-project.dto.ts
      update-project.dto.ts
    projects.controller.ts
    projects.service.ts
    projects.module.ts
```

## Arquitetura

- Controller: recebe as requisições HTTP.
- Service: executa as operações e gerencia os dados.
- Module: organiza os componentes da aplicação.
- DTO: define os dados recebidos pela API.
- JSON: armazena os registros de forma persistente.
- HTML: estrutura a interface.
- CSS: define a aparência da interface.
- JavaScript: realiza a comunicação com a API REST.

## Requisitos

- Node.js instalado.
- npm instalado.
- Navegador web.

## Instalação

Abra o terminal na pasta raiz do projeto e execute:

```bash
npm install
```

## Executar o BackEnd

```bash
npm run start:dev
```

O servidor estará disponível em:

http://localhost:3000/api

## Executar o FrontEnd

Com o servidor NestJS em execução, abra o arquivo:

frontend/index.html

No Windows, também é possível executar pelo PowerShell:

```powershell
Start-Process ".\frontend\index.html"
```

A interface permite gerenciar tarefas e projetos sem
a necessidade de utilizar ferramentas externas para
enviar requisições HTTP.

## Rotas de Tasks

| Método | Rota | Função |
|---|---|---|
| GET | /api/tasks | Listar tarefas |
| GET | /api/tasks/:id | Buscar tarefa |
| POST | /api/tasks | Criar tarefa |
| PUT | /api/tasks/:id | Editar tarefa |
| PATCH | /api/tasks/:id | Atualizar parcialmente |
| DELETE | /api/tasks/:id | Excluir tarefa |

### Exemplo POST

```json
{
  "descricao": "Estudar NestJS",
  "inicio": 1,
  "fim": 3
}
```

### Exemplo PUT

```json
{
  "descricao": "Estudar NestJS e JavaScript",
  "inicio": 1,
  "fim": 5
}
```

### Exemplo PATCH

```json
{
  "status": "concluida"
}
```

## Rotas de Projects

| Método | Rota | Função |
|---|---|---|
| GET | /api/projects | Listar projetos |
| GET | /api/projects/:id | Buscar projeto |
| POST | /api/projects | Criar projeto |
| PUT | /api/projects/:id | Editar projeto |
| PATCH | /api/projects/:id | Atualizar parcialmente |
| DELETE | /api/projects/:id | Excluir projeto |

### Exemplo POST

```json
{
  "nome": "CompFlow",
  "descricao": "Sistema de gerenciamento acadêmico",
  "status": "em desenvolvimento"
}
```

### Exemplo PATCH

```json
{
  "status": "concluido"
}
```

## Integração entre FrontEnd e BackEnd

O FrontEnd utiliza JavaScript e Fetch API para realizar
requisições HTTP ao servidor NestJS.

O CORS foi habilitado no arquivo src/main.ts para
permitir a comunicação entre a interface web e a API.

## Testes realizados

| Operação | Tasks | Projects |
|---|---|---|
| GET | Sucesso | Sucesso |
| POST | Sucesso | Sucesso |
| PUT | Sucesso | Sucesso |
| PATCH | Sucesso | Sucesso |
| DELETE | Sucesso | Sucesso |
| Persistência | Sucesso | Sucesso |

As operações foram testadas pelo BackEnd e pela
interface web.

## Persistência dos dados

Os registros são armazenados nos arquivos:

- data/tasks.json
- data/projects.json

Para verificar a persistência:

1. Cadastre uma tarefa e um projeto.
2. Encerre o servidor com Ctrl + C.
3. Execute novamente npm run start:dev.
4. Atualize a página do navegador.
5. Verifique se os registros permanecem cadastrados.

## Conclusão

O projeto implementa um sistema CRUD completo para
tarefas e projetos, utilizando NestJS no BackEnd e
HTML, CSS e JavaScript no FrontEnd.

As operações CRUD e a persistência dos dados foram
testadas com sucesso.