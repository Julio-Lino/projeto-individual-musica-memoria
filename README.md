<div align="center">

# TrilhaSonora

**Toda música guarda uma história.**

Plataforma web de memórias musicais, autorreconhecimento emocional e visualização de dados.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-303030?style=flat-square&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.4.7-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)
![Spotify](https://img.shields.io/badge/Spotify-Web_API-1DB954?style=flat-square&logo=spotify&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-Lubuntu-0068C8?style=flat-square&logo=linux&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)

Projeto Individual de Pesquisa e Inovação · Ciência da Computação · SPTech · 2026

</div>

## Sumário

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Stack tecnológica](#stack-tecnológica)
- [Arquitetura técnica](#arquitetura-técnica)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Modelagem de dados](#modelagem-de-dados)
- [Questionário e indicadores](#questionário-e-indicadores)
- [Documentação da API](#documentação-da-api)
- [Integração com Spotify](#integração-com-spotify)
- [Segurança](#segurança)
- [Instalação e execução](#instalação-e-execução)
- [Infraestrutura virtualizada](#infraestrutura-virtualizada)
- [Validação e diagnóstico](#validação-e-diagnóstico)
- [Identidade visual](#identidade-visual)
- [Limitações e evolução](#limitações-e-evolução)
- [Autoria e licença](#autoria-e-licença)

## Visão geral

O **TrilhaSonora** é uma aplicação full stack desenvolvida para investigar a relação entre música, sentimentos e memória afetiva. A plataforma permite registrar experiências associadas a músicas, compartilhar relatos com uma comunidade e visualizar indicadores construídos a partir de um questionário emocional.

O projeto nasceu da percepção de que plataformas musicais priorizam reprodução, popularidade e recomendações, enquanto o significado afetivo de uma música raramente é explorado. A proposta é utilizar a tecnologia como instrumento de autorreconhecimento, reflexão e conexão entre pessoas.

O sistema não realiza diagnóstico psicológico nem inferência clínica. Os resultados são descritivos, determinados por respostas fornecidas pelo próprio usuário e por regras explícitas de pontuação.

## Funcionalidades

| Módulo | Implementação |
|---|---|
| Home | Apresentação institucional, histórias, sentimentos e artistas lembrados |
| Cadastro e login | Validação de entradas, hash de senha e sessão autenticada no servidor |
| Comunidade | Listagem pública de relatos, filtro por sentimento e reprodução incorporada quando disponível |
| Publicação | Associação de música, artista, sentimento e relato; pesquisa Spotify ou entrada manual |
| Perfil | Identificação do usuário e gerenciamento das próprias histórias |
| Questionário | Seis questões emocionais, nota de humor, artista e música marcantes |
| Dashboard pessoal | Distribuição de sentimentos, sentimento predominante, humor e afinidade com outros participantes |
| Dashboard coletiva | Contagem de participantes, humor médio, distribuição dos sentimentos principais e rankings |

| Interface | Arquivo | Acesso funcional |
|---|---|---|
| Home | `public/index.html` | Público |
| Comunidade | `public/comunidade.html` | Público |
| Login | `public/login.html` | Público |
| Cadastro | `public/cadastro.html` | Público |
| Publicação | `public/publicar.html` | Autenticado |
| Perfil | `public/perfil.html` | Autenticado |
| Questionário | `public/questionario.html` | Envio autenticado |
| Dashboard | `public/dashboard.html` | Dados autenticados |

As páginas HTML são servidas estaticamente pelo Express. A autorização dos dados privados é aplicada nas rotas da API, não apenas na navegação da interface.

## Stack tecnológica

| Tecnologia | Aplicação técnica |
|---|---|
| HTML5 | Estrutura das páginas e formulários |
| CSS3 | Layout responsivo, componentes, estados visuais e tema escuro |
| JavaScript (Vanilla) | DOM, eventos, validações, vetores, laços, Fetch API e transformação de dados |
| Node.js | Runtime do backend e recursos nativos de criptografia |
| Express 4 | Servidor HTTP, roteamento, middleware e arquivos estáticos |
| WebDataViz | Base acadêmica adaptada para organizar API, controllers, models e acesso ao banco |
| mysql2/promise | Driver MySQL assíncrono, pool, prepared statements e transações |
| MySQL 8 | Persistência relacional, integridade referencial, agregações e consultas SQL |
| Chart.js 4.4.7 | Renderização de gráficos de rosca a partir dos resultados da API |
| Spotify Web API | Busca de faixas e metadados de músicas/artistas |
| dotenv | Carregamento da configuração por variáveis de ambiente |
| node:crypto | Scrypt, geração de tokens aleatórios e comparação de hashes |
| Lubuntu / UTM | Ambiente virtualizado para execução do serviço MySQL |
| Git / GitHub | Versionamento e distribuição do código-fonte |

## Arquitetura técnica

A solução adota arquitetura cliente-servidor com frontend e API servidos pela mesma aplicação Express. O banco de dados pode ser executado em uma VM independente, comunicando-se com o backend via TCP/IP. A WebDataViz é a base da própria API Node.js/Express, não um serviço externo adicional.

```mermaid
flowchart LR
    U([Usuário]) <-->|Interação| F[Frontend HTML CSS JS]
    F <-->|HTTP / JSON / Fetch| R
    subgraph APP[Aplicação Node.js / Express - WebDataViz]
        R[Routes] --> A[Middleware de autenticação]
        A --> C[Controllers]
        C --> M[Models]
        M --> P[Pool mysql2]
        C --> S[Spotify Service]
    end
    subgraph VM[VM Lubuntu - UTM]
        D[(MySQL 3307)]
    end
    P <-->|TCP / SQL| D
    S <-->|HTTPS / OAuth 2.0| SP[Spotify Web API]
```

### Responsabilidades das camadas

| Camada | Responsabilidade |
|---|---|
| Routes | Mapeamento de métodos HTTP e URLs para controllers; aplicação de middleware |
| Middleware | Sessões, autenticação, autorização e limitação de requisições |
| Controllers | Validação de dados, regras de entrada, coordenação de models e respostas HTTP |
| Models | Consultas SQL, agregação e persistência de dados |
| Database | Pool de conexões, prepared statements e transações |
| Services | Comunicação com a API externa e cache de metadados |
| Frontend | Interface, coleta de respostas e apresentação de indicadores |

### Fluxo de publicação de um relato

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend
    participant A as API WebDataViz
    participant D as MySQL
    U->>F: Preenche música, sentimento e relato
    F->>A: POST /historias/publicar/:idUsuario
    A->>A: Valida sessão, proprietário e entrada
    A->>D: INSERT musica / reutiliza ID existente
    A->>D: INSERT historia
    D-->>A: Resultado da gravação
    A-->>F: JSON
    F-->>U: Confirma publicação
```

## Estrutura do repositório

```text
projeto-individual-musica-memoria/
├── app.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── LICENSE
├── public/
│   ├── index.html
│   ├── login.html
│   ├── cadastro.html
│   ├── comunidade.html
│   ├── publicar.html
│   ├── perfil.html
│   ├── questionario.html
│   ├── dashboard.html
│   ├── assets/
│   ├── css/
│   │   ├── home.css
│   │   ├── inicio.css
│   │   └── dashboard.css
│   └── js/
│       ├── main.js
│       └── sessao.js
└── src/
    ├── controllers/
    ├── routes/
    ├── models/
    ├── middleware/
    │   └── auth.js
    ├── services/
    │   └── spotifyService.js
    └── database/
        ├── config.js
        └── script-tabelas.sql
```

## Modelagem de dados

O banco `trilhasonora` contém oito tabelas. O script de instalação cria as entidades, oito sentimentos, seis perguntas e 24 alternativas. Não cria contas de usuários fictícias ou reais.

```mermaid
erDiagram
    USUARIO ||--o{ HISTORIA : publica
    USUARIO ||--o{ TENTATIVA : realiza
    MUSICA ||--o{ HISTORIA : referencia
    SENTIMENTO ||--o{ HISTORIA : classifica
    SENTIMENTO ||--o{ ALTERNATIVA : pontua
    PERGUNTA ||--o{ ALTERNATIVA : possui
    TENTATIVA ||--o{ RESPOSTA : registra
    ALTERNATIVA ||--o{ RESPOSTA : selecionada
    USUARIO {
        int id PK
        varchar nome
        varchar email UK
        varchar senha
        datetime dtCadastro
    }
    MUSICA {
        int id PK
        varchar nome
        varchar artista
        varchar idSpotify UK
    }
    SENTIMENTO {
        int id PK
        varchar nome UK
    }
    HISTORIA {
        int id PK
        text relato
        datetime dtPublicacao
        int fk_usuario FK
        int fk_musica FK
        int fk_sentimento FK
    }
    PERGUNTA {
        int id PK
        int numero UK
        varchar texto
    }
    ALTERNATIVA {
        int id PK
        varchar texto
        int fk_pergunta FK
        int fk_sentimento FK
    }
    TENTATIVA {
        int id PK
        int fk_usuario FK
        datetime dtResposta
        tinyint humor
        varchar artista
        varchar musica
    }
    RESPOSTA {
        int fk_tentativa PK, FK
        int fk_alternativa PK, FK
    }
```

### Dicionário de dados

| Tabela | Campos e restrições relevantes |
|---|---|
| `usuario` | `id INT`, `nome VARCHAR(100)`, `email VARCHAR(100) UNIQUE`, `senha VARCHAR(255)`, `dtCadastro DATETIME` |
| `sentimento` | `id INT`, `nome VARCHAR(30) UNIQUE` |
| `musica` | `id INT`, `nome VARCHAR(100)`, `artista VARCHAR(100)`, `idSpotify VARCHAR(50) NULL UNIQUE`, chave única composta `(nome, artista)` |
| `historia` | `id INT`, `relato TEXT`, `dtPublicacao DATETIME`, três FKs obrigatórias: usuário, música e sentimento |
| `pergunta` | `id INT`, `numero INT UNIQUE`, `texto VARCHAR(200)` |
| `alternativa` | `id INT`, `texto VARCHAR(150)`, FKs de pergunta e sentimento |
| `tentativa` | `id INT`, FK de usuário, `dtResposta DATETIME`, `humor TINYINT CHECK (humor BETWEEN 1 AND 5)`, `artista` e `musica` como `VARCHAR(100)` |
| `resposta` | Chave primária composta `(fk_tentativa, fk_alternativa)`; ambas são FKs |

O relacionamento entre tentativas e alternativas é N:M e materializado por `resposta`. A aplicação valida que exista apenas uma alternativa por pergunta em cada envio; a chave composta, isoladamente, impede somente a repetição do mesmo par tentativa/alternativa.

A exclusão de um usuário propaga-se às suas histórias e tentativas por `ON DELETE CASCADE`; a exclusão da tentativa propaga-se às respostas. Os demais relacionamentos mantêm as restrições referenciais padrão.

A tabela `musica` mantém apenas identificação e metadados básicos. Capas e fotografias são consultadas externamente. A tabela `tentativa` registra artista e música como texto informado pelo participante, sem depender do catálogo Spotify.

### Exemplo de consulta relacional

```sql
SELECT u.nome AS usuario,
       m.nome AS musica,
       m.artista,
       s.nome AS sentimento,
       h.dtPublicacao
FROM historia h
JOIN usuario u ON u.id = h.fk_usuario
JOIN musica m ON m.id = h.fk_musica
JOIN sentimento s ON s.id = h.fk_sentimento
ORDER BY h.dtPublicacao DESC;
```

Para demonstrações públicas, utilize somente dados fictícios ou autorizados.

## Questionário e indicadores

### Coleta e persistência

O questionário possui nove etapas na interface: seis perguntas de classificação emocional e três campos complementares (humor, artista e música). Cada alternativa das seis perguntas possui uma FK para `sentimento`. Os oito sentimentos iniciais são Saudade, Alegria, Amor, Esperança, Nostalgia, Conforto, Tristeza e Energia.

O backend valida a quantidade de respostas, a existência das alternativas, a associação a perguntas distintas, a escala de humor e os limites dos textos. A persistência de `tentativa` e `resposta` ocorre dentro de uma transação: ou todas as operações são confirmadas, ou a gravação é revertida.

### Algoritmo de classificação

Cada alternativa selecionada representa um ponto para o sentimento associado. A distribuição pessoal é obtida com a seguinte consulta utilizada em `dashboardModel.js`:

```sql
SELECT s.nome AS sentimento, COUNT(*) AS total
FROM resposta r
JOIN alternativa a ON a.id = r.fk_alternativa
JOIN pergunta p ON p.id = a.fk_pergunta
JOIN sentimento s ON s.id = a.fk_sentimento
WHERE r.fk_tentativa = ?
GROUP BY s.id, s.nome
ORDER BY total DESC, MIN(p.numero), s.nome;
```

O primeiro resultado é o sentimento predominante. Em empate, prevalece o sentimento associado à pergunta de menor número; a ordenação pessoal também utiliza o nome como critério final. O agrupamento comunitário compara total e primeira pergunta em JavaScript.

Exemplo fictício:

| Sentimento | Pontos | Proporção |
|---|---:|---:|
| Nostalgia | 3 | 50% |
| Conforto | 2 | 33,3% |
| Saudade | 1 | 16,7% |

A fórmula é `percentual = (pontos do sentimento / total de respostas classificadas) × 100`. O frontend arredonda o indicador principal com `Math.round()`.

### KPIs pessoais e coletivos

| Indicador | Regra de cálculo | Fonte |
|---|---|---|
| Humor pessoal | Nota informada de 1 a 5, sem cálculo adicional | `tentativa.humor` |
| Percentual predominante | Pontos do primeiro sentimento / soma dos pontos × 100 | `resposta`, `alternativa`, `pergunta`, `sentimento` |
| Pessoas que sentem o mesmo | Número de outros participantes com o mesmo sentimento principal | Últimas tentativas dos participantes |
| Participantes | Contagem das últimas tentativas | `COUNT(*)` |
| Sentimento da comunidade | Sentimento principal mais frequente entre participantes | Agrupamento e ordenação no backend |
| Humor médio | Média das notas, arredondada para uma casa decimal | `ROUND(AVG(humor), 1)` |

A comunidade considera a tentativa com maior ID de cada usuário, evitando que respostas repetidas aumentem artificialmente sua participação:

```sql
SELECT MAX(id)
FROM tentativa
GROUP BY fk_usuario;
```

A média coletiva é calculada como soma das notas dividida pelo número de participantes. A distribuição coletiva conta **pessoas por sentimento principal**, enquanto a distribuição pessoal conta **alternativas por sentimento**. São métricas diferentes.

O Spotify não alimenta os KPIs: todos os indicadores do questionário derivam dos dados persistidos no MySQL. Os rankings públicos da home, por sua vez, são obtidos a partir das histórias publicadas.

## Documentação da API

Base URL local padrão: `http://localhost:3300`. As rotas utilizam JSON nas requisições com corpo e nas respostas de dados; mensagens de erro podem ser texto simples. Não há prefixo `/api` na implementação atual.

### Endpoints

| Método | Rota | Acesso | Finalidade |
|---|---|---|---|
| GET | `/` | Público | Página inicial |
| POST | `/usuarios/cadastrar` | Público, limitado | Cria conta |
| POST | `/usuarios/autenticar` | Público, limitado | Autentica e cria sessão |
| POST | `/usuarios/sair` | Público | Invalida sessão e limpa cookie |
| GET | `/historias/listar` | Público | Lista relatos da comunidade |
| GET | `/historias/listar/:idUsuario` | Proprietário | Lista relatos do usuário |
| POST | `/historias/publicar/:idUsuario` | Proprietário | Publica relato |
| PUT | `/historias/editar/:idHistoria` | Autor | Atualiza relato próprio |
| DELETE | `/historias/deletar/:idHistoria/:idUsuario` | Autor | Exclui relato próprio |
| GET | `/sentimentos/listar` | Público | Lista sentimentos |
| GET | `/questionario/perguntas` | Público | Perguntas com alternativas |
| POST | `/questionario/responder/:idUsuario` | Proprietário | Persiste tentativa e respostas |
| GET | `/dashboard/sentimentos` | Público | Sentimentos das histórias |
| GET | `/dashboard/artistas` | Público | Cinco artistas mais lembrados nas histórias |
| GET | `/dashboard/pessoal/:idUsuario` | Proprietário | Indicadores pessoais |
| GET | `/dashboard/comunidade` | Autenticado | Indicadores coletivos |
| GET | `/spotify/buscar?q=...` | Autenticado, limitado | Pesquisa faixas |
| GET | `/spotify/musicas?ids=...` | Público, limitado | Consulta metadados por IDs |

### Cadastro e autenticação

`POST /usuarios/cadastrar` — exemplo de corpo, exclusivamente para ambiente de teste:

```json
{
  "nomeServer": "Usuario Demo",
  "emailServer": "demo@example.com",
  "senhaServer": "SenhaDemo123"
}
```

Resposta de sucesso: HTTP 201, `{"sucesso": true}`. E-mail duplicado: HTTP 409.

`POST /usuarios/autenticar` recebe `emailServer` e `senhaServer`. Em caso de sucesso, devolve `id`, `nome` e `email` e define o cookie `ts_session`. O hash não é retornado ao navegador.

### Publicação e questionário

Exemplo de corpo para publicação ou edição:

```json
{
  "musicaServer": "Musica demonstrativa",
  "artistaServer": "Artista demonstrativo",
  "idSpotifyServer": null,
  "relatoServer": "Uma lembranca ficticia associada a esta musica.",
  "idSentimentoServer": 5
}
```

O ID de sentimento deve existir no banco; `5` é apenas um exemplo do seed inicial. A publicação limita música e artista a 100 caracteres e relato a 2.000 caracteres. `idSpotifyServer` é opcional e, quando informado, deve conter 22 caracteres alfanuméricos.

Exemplo de corpo para `POST /questionario/responder/:idUsuario`:

```json
{
  "respostasServer": [1, 5, 9, 13, 17, 21],
  "humorServer": 5,
  "artistaServer": "Artista demonstrativo",
  "musicaServer": "Musica demonstrativa"
}
```

Os IDs são ilustrativos e correspondem a uma alternativa por pergunta no seed de uma instalação limpa. Consulte `/questionario/perguntas` para obter os IDs reais. A resposta de sucesso contém `idTentativa`.

### Exemplo de resposta da dashboard pessoal

```json
{
  "respondeu": true,
  "tentativa": {
    "id": 1,
    "humor": 5,
    "artista": "Artista demonstrativo",
    "musica": "Musica demonstrativa",
    "dtResposta": "2026-11-28T12:00:00.000Z"
  },
  "sentimentos": [
    { "sentimento": "Nostalgia", "total": 3 },
    { "sentimento": "Conforto", "total": 2 },
    { "sentimento": "Saudade", "total": 1 }
  ],
  "pessoasIgual": 2,
  "pessoas": 5,
  "humorMedio": 4.2
}
```

Sem tentativa válida, o endpoint retorna `{"respondeu": false}`. Os valores acima são fictícios, não métricas reais da plataforma.

### Status HTTP

| Status | Significado no projeto |
|---|---|
| 200 / 201 / 204 | Consulta ou operação bem-sucedida / cadastro / logout |
| 400 | Dados inválidos |
| 401 | Sessão ausente ou expirada |
| 403 | Credenciais inválidas ou acesso não autorizado |
| 404 | Usuário não encontrado em determinados fluxos |
| 409 | E-mail duplicado |
| 413 | Corpo HTTP acima do limite |
| 429 | Limite de requisições excedido |
| 500 | Falha interna |
| 502 / 503 / 504 | Falha externa, configuração Spotify indisponível ou timeout |

## Integração com Spotify

A integração implementa o fluxo OAuth 2.0 **Client Credentials** no backend. Não solicita login Spotify do usuário nem acesso a seu histórico pessoal de reprodução.

```mermaid
sequenceDiagram
    participant F as Frontend
    participant B as Spotify Service
    participant T as Spotify Accounts
    participant S as Spotify Web API
    F->>B: Consulta de música
    opt Token ausente ou expirado
        B->>T: POST /api/token - client_credentials
        T-->>B: Access token + expires_in
    end
    B->>S: GET /v1/search ou metadados - Bearer token
    S-->>B: JSON
    B-->>F: Metadados formatados
```

O serviço utiliza timeout de 5 segundos por requisição externa, token em memória renovado antes da expiração, pesquisa de até oito faixas e cache de metadados em memória. A rota de consulta múltipla aceita até 20 IDs válidos distintos. As chaves permanecem em variáveis de ambiente do servidor.

O cadastro manual de músicas permite utilizar as funcionalidades centrais sem depender da API externa. Capas, fotos e reprodução incorporada dependem da disponibilidade dos recursos Spotify e da configuração da conta/app. Consulte as condições atuais no [Spotify for Developers](https://developer.spotify.com/documentation/web-api).

## Segurança

### Hash de senhas

A versão atual utiliza Scrypt assíncrono, disponível em `node:crypto`, com os parâmetros abaixo:

| Parâmetro | Valor |
|---|---|
| N | 32768 |
| r | 8 |
| p | 3 |
| Salt | 16 bytes aleatórios (armazenados em hexadecimal) |
| Chave derivada | 64 bytes |
| maxmem | 64 MiB |
| Comparação | `timingSafeEqual` |

Formato de armazenamento: `scrypt$<salt_hex>$<chave_hex>`. O salt em hexadecimal é utilizado como string na derivação, de forma consistente na criação e na verificação. Novas contas exigem senha de 8 a 256 caracteres com letra e número.

Hashes legados SHA-1 de 40 caracteres hexadecimais são verificados somente para compatibilidade. Após login válido, o backend substitui o hash por Scrypt automaticamente. Senhas antigas em texto puro não são aceitas pelo mecanismo atual e precisam de uma estratégia de redefinição.

### Sessão e autorização

- Token opaco de 32 bytes gerado com `crypto.randomBytes`, transmitido no cookie `ts_session`.
- Cookie `HttpOnly`, `SameSite=Strict`, `Path=/` e `Secure` configurável para HTTPS.
- Sessões mantidas em `Map` no servidor, com validade fixa de oito horas e limpeza periódica.
- Logout invalida o token no servidor e limpa o cookie.
- `requireAuth` valida sessão; `owner` confere a correspondência entre o usuário autenticado e o ID solicitado.
- Edição e exclusão de relatos também usam o proprietário como condição no SQL.
- `sessionStorage` mantém dados de interface, não é fonte confiável de autorização.

### Proteção HTTP e acesso ao banco

| Controle | Implementação |
|---|---|
| SQL Injection | `pool.execute(sql, valores)` com placeholders `?` |
| Conexões | Pool de 10 conexões, fila limitada a 50 e `multipleStatements: false` |
| Consistência | Transações com commit, rollback e liberação de conexão |
| Rate limiting geral | 600 requisições/minuto por IP |
| Cadastro | 10 requisições/15 minutos por IP |
| Login | 15 requisições/15 minutos por IP |
| Spotify | 30 requisições/minuto por IP, por middleware de rota |
| Corpo HTTP | Limite de 32 KiB |
| Origem | Verificação de Origin e Sec-Fetch-Site em métodos de escrita |
| Cabeçalhos | CSP, X-Frame-Options, nosniff, Referrer-Policy e Permissions-Policy |
| Respostas privadas | Cache-Control: no-store nas rotas autenticadas |
| Segredos | `.env` e `.env.*` excluídos do versionamento, exceto `.env.example` |

A política CSP atual permite scripts e estilos inline para compatibilidade com o frontend existente. Isso reduz sua capacidade de mitigar XSS; a migração para arquivos externos e uma CSP mais restritiva é uma evolução prevista. Os controles descritos não equivalem a uma certificação de segurança ou auditoria completa.

## Instalação e execução

### Pré-requisitos

- Git;
- Node.js 22 ou superior (recomendação para execução; o projeto usa Fetch API nativa);
- npm;
- MySQL 8 com acesso administrativo para instalação inicial;
- Navegador moderno;
- UTM e Lubuntu, opcionais para reproduzir a infraestrutura virtualizada;
- Credenciais Spotify, opcionais para consulta de metadados externos.

### 1. Clonar e instalar

```bash
git clone https://github.com/Julio-Lino/projeto-individual-musica-memoria.git
cd projeto-individual-musica-memoria
npm ci
```

### 2. Inicializar o banco de dados

Em uma instalação nova, importe o script usando um usuário administrativo do MySQL:

```bash
mysql -u root -p < src/database/script-tabelas.sql
```

Alternativamente, execute o script no MySQL Workbench conectado à instância desejada. O script não é idempotente: execute apenas em um banco novo. Se já possuir dados, faça backup e utilize migrações específicas; não recrie o banco indiscriminadamente.

### 3. Criar usuário dedicado

Exemplo para MySQL e Node.js na mesma máquina. Substitua a senha de exemplo antes de executar:

```sql
CREATE USER 'trilhasonora_app'@'localhost'
IDENTIFIED BY 'SUBSTITUA_POR_UMA_SENHA_FORTE';

GRANT SELECT, INSERT, UPDATE, DELETE
ON trilhasonora.* TO 'trilhasonora_app'@'localhost';
```

Em uma VM, configure a origem do usuário MySQL para o endereço efetivo do host autorizado. Não conceda acesso administrativo global à aplicação.

### 4. Configurar o ambiente

```bash
cp .env.example .env
```

Edite o arquivo local, mantendo-o fora do Git:

```dotenv
AMBIENTE_PROCESSO=producao
DB_HOST=localhost
DB_DATABASE=trilhasonora
DB_USER=trilhasonora_app
DB_PASSWORD=
DB_PORT=3306
APP_HOST=localhost
APP_PORT=3300
COOKIE_SECURE=false
APP_ORIGIN=
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=
```

| Variável | Finalidade |
|---|---|
| `AMBIENTE_PROCESSO` | Seleção de `.env` ou `.env.dev`, via variável do processo antes de iniciar |
| `DB_HOST` / `DB_PORT` | Host e porta do MySQL |
| `DB_DATABASE` | Nome do schema |
| `DB_USER` / `DB_PASSWORD` | Credenciais do usuário dedicado |
| `APP_PORT` | Porta HTTP do Express |
| `APP_HOST` | Host apresentado no log de inicialização; não restringe a interface de escuta |
| `COOKIE_SECURE` | `true` quando houver HTTPS; `false` no HTTP local |
| `APP_ORIGIN` | Origem HTTP(S) permitida para operações de escrita; vazia usa a origem inferida da requisição |
| `SPOTIFY_CLIENT_ID` / `SPOTIFY_CLIENT_SECRET` | Credenciais do Spotify Web API |

A seleção do arquivo dotenv ocorre antes de seu carregamento. Para desenvolvimento, copie o exemplo para `.env.dev` e inicie com `AMBIENTE_PROCESSO=desenvolvimento npm run dev` em macOS/Linux. No PowerShell, use `$env:AMBIENTE_PROCESSO='desenvolvimento'; npm run dev`.

### 5. Executar a aplicação

```bash
npm start
```

Abra **http://localhost:3300** ou a porta definida em `APP_PORT`. Para explorar a dashboard, crie uma conta de teste e responda ao questionário. O arquivo HTML sozinho não substitui o servidor Express.

## Infraestrutura virtualizada

O cenário acadêmico utiliza macOS como host e uma VM Lubuntu no UTM para o MySQL. A aplicação Node.js executa no host e acessa a instância virtual pela rede. O ambiente local pode utilizar MySQL na porta 3306; a VM foi configurada no cenário do projeto para a porta 3307.

```mermaid
flowchart LR
    subgraph HOST[Host macOS]
        F[Navegador] <-->|HTTP 3300| N[Node.js / Express]
    end
    subgraph VM[UTM / Lubuntu]
        M[(MySQL 3307)]
    end
    N <-->|TCP rede virtual| M
```

Na VM, verifique o serviço e a escuta:

```bash
sudo systemctl status mysql
sudo ss -lntp | grep 3307
hostname -I
```

No host, teste a conectividade substituindo `IP_DA_VM` pelo endereço privado atual:

```bash
nc -vz IP_DA_VM 3307
mysql -h IP_DA_VM -P 3307 -u trilhasonora_app -p
```

Configure `DB_HOST` e `DB_PORT=3307` no arquivo de ambiente local. O MySQL deve escutar na interface privada apropriada e aceitar somente os hosts autorizados. A porta do banco não deve ser publicada na Internet. Restrinja o firewall à origem necessária e mantenha os endereços e credenciais específicos do ambiente fora da documentação pública.

## Validação e diagnóstico

O projeto não possui uma suíte automatizada de testes declarada no `package.json`. Os procedimentos abaixo são verificações reproduzíveis, não uma afirmação de que foram executados neste ambiente.

### Verificações HTTP

```bash
curl -i http://localhost:3300/sentimentos/listar
curl -i http://localhost:3300/questionario/perguntas
curl -i http://localhost:3300/dashboard/pessoal/1
```

Os dois primeiros devem retornar HTTP 200 em uma instalação inicializada; o terceiro deve retornar 401 sem sessão.

Para verificar autenticação, utilize uma conta de teste criada previamente e um arquivo de cookies temporário:

```bash
curl -i -c cookies.txt -H 'Content-Type: application/json' \
  -d '{"emailServer":"demo@example.com","senhaServer":"SenhaDemo123"}' \
  http://localhost:3300/usuarios/autenticar
```

Com o ID retornado, consulte a própria dashboard utilizando `curl -b cookies.txt http://localhost:3300/dashboard/pessoal/ID_DO_USUARIO`. Ao consultar um ID diferente, espere HTTP 403. Depois execute o logout e apague o arquivo temporário:

```bash
curl -i -b cookies.txt -X POST http://localhost:3300/usuarios/sair
rm -f cookies.txt
```

Não versione cookies, tokens ou dados reais usados nos testes.

### Roteiro de testes manuais

| Cenário | Resultado esperado |
|---|---|
| Cadastro válido | Conta criada com hash Scrypt |
| E-mail duplicado | HTTP 409 |
| Senha incorreta | Login rejeitado |
| Login SHA-1 legado válido | Migração automática do hash |
| Acesso privado sem sessão | HTTP 401 |
| Acesso à dashboard de outro usuário | HTTP 403 |
| Questionário incompleto | Rejeição sem gravação parcial |
| Questionário válido | Tentativa e respostas gravadas |
| Segunda tentativa | Indicadores passam a considerar o maior ID |
| Spotify indisponível | Entrada manual e funcionalidades centrais preservadas |
| Logout | Token anterior deixa de autorizar acesso |

### Solução de problemas

| Sintoma | Diagnóstico recomendado |
|---|---|
| `ECONNREFUSED` | Serviço MySQL parado, porta incorreta ou interface sem escuta |
| `ETIMEDOUT` | Rede da VM, firewall ou host incorreto |
| `ER_ACCESS_DENIED_ERROR` | Usuário, senha ou permissão de origem inválidos |
| `ER_NO_SUCH_TABLE` | Script de instalação não importado na instância correta |
| `EADDRINUSE` | Porta HTTP ocupada; alterar `APP_PORT` |
| 401 após reinício | Sessões são voláteis; autenticar novamente |
| Cookie não funciona localmente | Verificar `COOKIE_SECURE=false` para HTTP local |
| Spotify 503 | Verificar credenciais e permissões do aplicativo externo |
| Spotify 429 | Aguardar limite de requisições |

## Identidade visual

O frontend utiliza um tema escuro, com destaque verde, inspirado em interfaces musicais. A paleta abaixo corresponde às variáveis presentes em `public/css/dashboard.css`:

| Elemento | Cor |
|---|---|
| Fundo | `#0D0F0E` |
| Superfícies | `#151816` |
| Bordas | `#242A26` |
| Destaques | `#22C55E` |
| Texto secundário | `#A3A3A3` |

A interface emprega cards, gráficos de rosca, navegação lateral e componentes que destacam os dados pessoais e comunitários.

## Limitações e evolução

O TrilhaSonora é um projeto acadêmico funcional, não uma plataforma clínica ou uma aplicação comercial pronta para produção. A arquitetura atual utiliza uma única instância do backend e sessões/cache em memória. Reiniciar o processo invalida sessões, e múltiplas instâncias não compartilham seu estado.

Próximos passos técnicos:

- Adotar HTTPS com proxy reverso, cookies seguros e configuração de origem explícita;
- Persistir sessões e rate limiting em armazenamento compartilhado para escalabilidade;
- Reforçar a CSP e revisar todas as superfícies de renderização de conteúdo de usuários;
- Implementar testes automatizados de unidade, integração e autorização;
- Automatizar CI, análise de dependências e detecção de segredos;
- Adicionar paginação às listagens públicas e índices orientados por planos de execução;
- Implementar recuperação de senha e desativação/eliminação de contas com política de retenção;
- Versionar o schema por migrações e documentar processos de backup/restauração;
- Revisar consistência transacional do fluxo de publicação de músicas e relatos;
- Considerar restrição adicional no banco para impedir mais de uma resposta por pergunta em uma tentativa.

Como os relatos e nomes dos autores são públicos, uma demonstração deve utilizar dados sintéticos ou autorizados. Mudanças nas categorias emocionais podem afetar indicadores históricos, pois as respostas referenciam alternativas e sentimentos atuais.

## Autoria e licença

**Julio Cézar Lino dos Santos** — Ciência da Computação, São Paulo Tech School.

- GitHub: [Julio-Lino](https://github.com/Julio-Lino)
- LinkedIn: [Julio Lino](https://www.linkedin.com/in/julio-lino-58a7a2284/)

Projeto Individual de Pesquisa e Inovação, desenvolvido no primeiro semestre de 2026-2, com base na estrutura acadêmica WebDataViz da SPTech.

O repositório contém a licença MIT da base WebDataViz; consulte [LICENSE](LICENSE) para os termos e créditos originais. Marcas, capas de álbuns, fotografias e conteúdo de terceiros permanecem sujeitos aos direitos de seus respectivos titulares. TrilhaSonora é um projeto acadêmico independente, sem afiliação oficial com Spotify.

---

<div align="center">

**TrilhaSonora — ouvir, sentir, lembrar.**

</div>
