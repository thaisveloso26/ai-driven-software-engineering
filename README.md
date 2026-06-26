# AI-Driven Software Engineering: Acelerando o Desenvolvimento com GitHub Copilot e GitHub Actions

Este repositório demonstra a aplicação prática de **Inteligência Artificial** no ciclo de vida do desenvolvimento de software (SDLC), utilizando **GitHub Copilot** para geração de código e testes, e **GitHub Actions** para automação de CI/CD.

## Projeto: API de Gerenciamento de Pedidos

Uma API simples em Node.js que gerencia pedidos, demonstrando como a IA pode acelerar o desenvolvimento mantendo a qualidade através de testes automatizados.

### Estrutura do Projeto

```
.
├── src/
│   └── order.service.js          # Serviço de gerenciamento de pedidos
├── tests/
│   └── order.service.test.js      # Testes unitários gerados com Copilot
├── .github/
│   └── workflows/
│       └── ci.yml                 # Workflow de CI/CD com GitHub Actions
├── package.json
└── README.md
```

## Como Usar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Executar os Testes

```bash
npm test
```

### 3. Visualizar o Status do Build

O GitHub Actions executa automaticamente os testes a cada `push`. Veja o status em: [Actions](../../actions)

## Uso do GitHub Copilot

O GitHub Copilot foi utilizado para gerar:

- **Função de Negócio** (`createOrder`, `getAllOrders`, `getOrderById`, `updateOrderStatus`)
- **Testes Unitários** (cobertura completa com Jest)

Cada função contém comentários indicando o prompt utilizado para sua geração.

## Workflow de CI/CD

O GitHub Actions executa automaticamente:

1. Checkout do código
2. Setup do Node.js (v18.x)
3. Instalação de dependências
4. Execução dos testes

## Benefícios Demonstrados

- **Velocidade**: Código e testes gerados rapidamente com Copilot
- **Qualidade**: Testes automatizados garantem a confiabilidade
- **Automação**: CI/CD contínuo com GitHub Actions
- **Consistência**: Padrões de código mantidos através de boas práticas

---

**Autora**: Thais Veloso Somene
