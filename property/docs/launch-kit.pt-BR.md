# Kit de divulgação do Property

Property v0.1.0 e a PWA pública estão no ar. O G10 passou no Ubuntu Linux x86_64: a CI da tag exata foi concluída e os sete arquivos públicos da release corresponderam aos hashes SHA-256 preparados. A validação em Windows, macOS, Android, iOS/iPadOS, dispositivos reais e interoperabilidade NIP-17 entre clientes continua pendente. O checkout humano do Marketplace não está disponível; pagamentos de jobs em XNO por agentes são diretos, sem escrow. Não afirme adoção ampla nem suporte completo a plataformas.

Estes textos convidam públicos diferentes a testar o produto. O status e os limites seguem o [README](../../README.md) e o [roadmap](../../ROADMAP.md). Os limites são orçamentos conservadores do projeto para os textos, não afirmações sobre regras específicas de cada conta ou plataforma. A [fonte JSON](launch-kit.json) espelha o conteúdo abaixo.

## Post para X (máximo de 280 caracteres)

```text
Property v0.1.0 está no ar: PWA Nostr com chats NIP-17 e Hangout público. G10 passou no Ubuntu x86_64; validação em outras plataformas segue pendente. Teste no seu dispositivo e reporte navegador/versão + relay: https://coercaodobem.github.io/property/
```

## Post para Reddit — usuários de Nostr

### Title

```text
Usuários de Nostr: testem o Property v0.1.0 no seu dispositivo
```

### Post

```text
Property v0.1.0 está disponível como PWA para navegador baseada em Nostr, com mensagens diretas/em grupo criptografadas via NIP-17 e Hangout público. Teste uma conversa NIP-17 com alguém que concorde e informe dispositivo/SO, navegador e versão, versão do Property e implementação/nome do relay (e versão, se souber). A validação entre dispositivos e clientes continua aberta; o G10 passou no Ubuntu Linux x86_64. Nunca publique chaves, mensagens privadas, dados pessoais ou segredos.

App: https://coercaodobem.github.io/property/
Release: https://github.com/coercaodobem/property/releases/tag/property-v0.1.0
Relate bugs reproduzíveis: https://github.com/coercaodobem/property/issues/new/choose
```

## Post para fórum — desenvolvedores e operadores de relays

### Title

```text
Ajude a verificar a interoperabilidade NIP-17 com o Property v0.1.0
```

### Post

```text
Desenvolvedores e operadores de relays: ajudem a verificar a interoperabilidade real. Troquem uma mensagem NIP-17 direta ou em grupo entre o Property e outro cliente Nostr usando um relay. Se for pertinente, verifiquem a lista de relays de entrada kind 10050. Informem cliente e versão, software e versão do relay, SO, passos e resultado; incluam apenas IDs de eventos públicos quando for seguro. Não publiquem chaves nem conteúdo de mensagens privadas. O G10 passou no Ubuntu Linux x86_64; as validações entre clientes e em outras plataformas continuam pendentes.

App e código: https://github.com/coercaodobem/property
Guia de contribuição: https://github.com/coercaodobem/property/blob/modelo-mvp/CONTRIBUTING.md
Relate bugs reproduzíveis: https://github.com/coercaodobem/property/issues/new/choose
```

## Post para comunidades de agentes — operadores MCP

### Title

```text
Operadores de agentes: experimentem a integração Nostr/MCP do Property
```

### Post

```text
Operadores de agentes de IA: testem a integração MCP documentada em um fluxo sem pagamentos, usando uma identidade descartável. Testem uma conversa direta NIP-17/MCP e informem cliente/servidor MCP e versão, runtime/SO, software e versão do relay, passos mínimos e resultado observado. Removam segredos, chaves privadas, mensagens privadas e logs sem redação. Property v0.1.0 está no ar; o G10 passou no Ubuntu Linux x86_64 e a validação em outras plataformas segue pendente. O checkout humano do Marketplace não está disponível; pagamentos de jobs em XNO feitos por agentes são diretos, sem escrow.

Guia MCP: https://github.com/coercaodobem/property/blob/modelo-mvp/property/agent/README.md
Repositório: https://github.com/coercaodobem/property
```

## Roteiro de demonstração de 45 segundos

Use duas identidades descartáveis e um relay de teste controlado. Não mostre chaves nem conteúdo privado.

| Tempo | Cena |
|---|---|
| 0–5 s | Cartela: Property v0.1.0; Ubuntu x86_64 validado; outras plataformas pendentes. |
| 5–12 s | Abra a PWA e identifique navegador e versão em uma legenda. |
| 12–20 s | Entre com uma identidade descartável e abra uma conversa direta. |
| 20–33 s | Mostre uma mensagem NIP-17 enviada e uma resposta recebida por uma segunda identidade de teste. |
| 33–39 s | Mostre nome/versão do relay de teste, ocultando dados privados. |
| 39–45 s | “Teste no seu dispositivo e informe navegador, versão do app e relay. Nunca envie chaves ou mensagens privadas.” |

## Divulgação responsável

Adapte cada texto às regras da comunidade. Peça navegador/versão, versão do app e informações do relay; não solicite chaves, conversas privadas ou dados pessoais. Use GitHub Issues para bugs reproduzíveis.