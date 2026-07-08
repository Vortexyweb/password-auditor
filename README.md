# 🎯 Password Auditor | Auditor de Senhas

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

## 🚀 O que é o Password Auditor?
Ferramenta de linha de comando que verifica se suas senhas foram expostas em violações de dados conhecidas, utilizando a API HaveIBeenPwned com o **modelo de k-anonimidade** — apenas um prefixo do hash da sua senha é enviado para a API, garantindo que a senha completa nunca saia do seu computador.

## ⚡ Funcionalidades Principais
- **Modelo de K-Anonimidade** — Apenas 5 caracteres do hash SHA-1 são enviados à API
- **Análise de Força da Senha** — Verificação local de força sem enviar dados
- **Processamento em Lote** — Verifique múltiplas senhas a partir de um arquivo
- **Modo Interativo** — Verifique senhas uma a uma em tempo real
- **Interface Bonita no Terminal** — Saída colorida com indicadores visuais
- **Controle de Taxa** — Tratamento integrado de limites de taxa da API
- **Privacidade em Primeiro Lugar** — Suas senhas nunca são transmitidas

## 🛠️ Tecnologias Utilizadas
- **Node.js** — Ambiente de execução
- **Commander.js** — Framework de CLI
- **Axios** — Cliente HTTP
- **Chalk** — Estilização do terminal
- **API HaveIBeenPwned** — Banco de dados de violações

## 📦 Como Usar

### Verificar uma Única Senha

```bash
# Verificação básica
node index.js check "minhasenha123"

# Com análise detalhada de força
node index.js check "minhasenha123" --verbose
```

### Verificar Senhas de um Arquivo

```bash
# Crie um arquivo com senhas (uma por linha)
echo -e "senha123\n123456\nqwerty" > senhas.txt

# Verifique todas as senhas
node index.js file senhas.txt

# Com saída detalhada
node index.js file senhas.txt --verbose
```

### Modo Interativo

```bash
# Inicie uma sessão interativa
node index.js interactive

# Digite as senhas para verificar, 'quit' para sair
```

### Exemplo de Saída

```
🔐 Password Auditor - HaveIBeenPwned Checker

─────────────────────────────────────────
Senha: ********
Força: Forte (5/6 verificações aprovadas)

✓ Não encontrada em nenhuma violação de dados conhecida

─────────────────────────────────────────
Senha: ******
Força: Fraca (2/6 verificações aprovadas)

⚠️  VIOLADA: Encontrada em 12.345 violações de dados!
   Esta senha está comprometida e NÃO deve ser utilizada.
```

## 🔧 Como Instalar e Rodar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/yourusername/password-auditor.git
```

2. Navegue até o diretório e instale as dependências:
```bash
cd password-auditor
npm install
```

3. (Opcional) Torne executável:
```bash
chmod +x index.js
```

## 📁 Estrutura do Projeto

```
password-auditor/
├── index.js          # Aplicação principal do CLI
├── package.json      # Dependências e scripts
└── README.md         # Este arquivo
```

## 🔐 Como Funciona a K-Anonimidade

1. Sua senha é hasheada com SHA-1
2. Apenas os **primeiros 5 caracteres** do hash são enviados à API
3. A API retorna todos os hashes que começam com esses 5 caracteres
4. Seu cliente verifica se o hash completo aparece nos resultados
5. **O hash completo da sua senha nunca é transmitido**

## ⚠️ Notas de Segurança

- Esta ferramenta verifica apenas violações **publicamente conhecidas**
- Novas violações podem não estar disponíveis imediatamente
- Utilize sempre senhas únicas e fortes para cada serviço
- Considere utilizar um gerenciador de senhas

## 👤 Autor

[Nyox](https://github.com/yourusername) — Desenvolvedor comprometido com segurança e boas práticas.

## 📄 Licença

Este projeto está licenciado sob a Licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
