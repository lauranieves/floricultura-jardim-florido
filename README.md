# 🌷 API - Floricultura Jardim Florido

## 📌 Sobre o Projeto

A API Floricultura Jardim Florido foi criada para apresentar informações
sobre uma floricultura, seus serviços e plantas disponíveis.

O projeto utiliza Node.js e Express.js e possui rotas GET para testes
utilizando o Thunder Client.

## 🛠️ Tecnologias Utilizadas

- Node.js
- Express.js
- Thunder Client

## 🔗 Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Página inicial da Floricultura Jardim Florido |
| GET | `/sobre` | Informações sobre entregas e cuidados com plantas |
| GET | `/flores` | Lista de 3 plantas em formato JSON |

## 🧪 Como Rodar e Testar

1. Abra o projeto no VS Code.
2. No terminal, execute:

```bash
# 1. Cria o package.json
npm init -y

# 2. Configura ES Modules
npm pkg set type="module"

# 3. Instala o Express
npm install express
