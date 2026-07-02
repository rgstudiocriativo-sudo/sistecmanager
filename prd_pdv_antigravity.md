# PRD — PDV Sistec / Manager (Baseado no fluxo do PDF)

## Objetivo
Documentar o fluxo funcional do PDV mostrado no PDF para servir como base de desenvolvimento no Antigravity, usando o material como referência de telas, estados e operações principais do caixa.

## Fonte
Este PRD foi estruturado com base no PDF enviado pelo usuário, que apresenta visualmente as telas e operações do PDV:
- Login
- Abertura do caixa
- Tela principal
- Recebimento
- Aguardando validação
- NFC-e autorizada
- Menu de opções
- Fechamento do caixa
- Reimpressão de cupom
- Cancelamento de cupom
- Ticket funcionário
- Sangria
- Reforço
- Pagamento de despesa
- Troca / devolução
- Orçamento
- Pendências de faturamento
- Vale desconto
- Pendências de transmissão

---

## 1. Visão geral do produto

O PDV é um sistema de frente de caixa com foco em operação de venda presencial, emissão de NFC-e e controle operacional do caixa.

O fluxo principal observado é:

1. Login do operador
2. Abertura do caixa
3. Caixa livre / tela principal
4. Inclusão de produtos
5. Finalização da venda
6. Recebimento / pagamento
7. Validação fiscal
8. Autorização da NFC-e
9. Encerramento da venda e retorno ao estado inicial

Além do fluxo principal, o sistema possui rotinas auxiliares de operação de caixa e tratamento de exceções.

---

## 2. Objetivo do MVP

Construir um MVP funcional no Antigravity que permita:

- autenticar o operador
- abrir e fechar caixa
- registrar vendas com itens
- receber pagamentos
- simular ou processar status fiscais
- registrar operações paralelas do caixa
- consultar, reimprimir, cancelar ou tratar pendências
- manter a lógica de estados do PDV

---

## 3. Escopo funcional

### Dentro do escopo
- Login de operador
- Controle de sessão de caixa
- Venda com múltiplos itens
- Tela principal com carrinho
- Recebimento da venda
- Estados fiscais da venda
- Rotinas operacionais do caixa
- Consulta de pendências e reprocessamento manual
- Orçamento
- Troca / devolução
- Vale desconto

### Fora do escopo inicial
- Fiscal real com SEFAZ
- Integração TEF real
- Integração real com impressora
- Integração bancária
- Multiempresa avançado
- Regras fiscais completas
- Auditoria avançada com trilha completa

---

## 4. Perfis de usuário

### Operador de caixa
Responsável por abrir o caixa, registrar vendas, receber pagamentos e executar operações permitidas.

### Supervisor / gerente
Responsável por operações sensíveis, como cancelamento, sangria, reforço, fechamento e tratamento de pendências.

### Administrador
Responsável por configurações, cadastros e permissões.

---

## 5. Módulos do sistema

## 5.1 Autenticação
Responsável por controlar acesso ao PDV.

### Funções
- login por usuário e senha
- identificação do operador
- validação de permissões
- associação do operador ao caixa ou terminal

### Regras
- somente usuários autorizados acessam o PDV
- permissões definem quais operações cada perfil pode executar

---

## 5.2 Sessão de caixa
Responsável por abrir, manter e encerrar o caixa.

### Funções
- abertura de caixa
- registro do valor inicial
- manutenção do status do caixa
- fechamento de caixa
- apuração de diferenças

### Regras
- sem caixa aberto não é possível vender
- cada venda deve estar vinculada a uma sessão de caixa ativa
- após fechamento, novas vendas ficam bloqueadas até nova abertura

---

## 5.3 Frente de venda
Responsável pela operação principal do PDV.

### Funções
- leitura de código de barras
- busca manual de produtos
- inclusão de itens
- alteração de quantidade
- remoção de itens
- cálculo de subtotal e total

### Regras
- item inativo não pode ser vendido
- preço e desconto podem exigir permissão
- estoque pode ser validado, dependendo da estratégia do MVP

---

## 5.4 Recebimento
Responsável por concluir financeiramente a venda.

### Funções
- seleção de forma de pagamento
- recebimento em dinheiro
- recebimento em cartão
- PIX
- ticket / convênio / outros
- pagamento misto
- cálculo de troco

### Regras
- a venda só pode avançar quando o valor total for quitado
- troco só se aplica quando houver dinheiro
- o sistema deve suportar múltiplas formas de pagamento na mesma venda

---

## 5.5 Fiscal
Responsável pelo status fiscal da venda.

### Funções
- preparar documento fiscal
- enviar para validação
- marcar venda como aguardando validação
- autorizar documento
- registrar rejeição ou pendência
- cancelar documento
- manter histórico do status fiscal

### Regras
- após pagamento, a venda deve ir para processamento fiscal
- quando autorizada, a venda é concluída
- quando falhar, a venda deve ir para pendência de transmissão ou rejeição

---

## 5.6 Operações de caixa
Responsável por movimentos financeiros paralelos à venda.

### Funções
- sangria
- reforço
- pagamento de despesa
- ticket funcionário

### Regras
- toda operação deve registrar operador, data, hora, valor e motivo
- essas operações devem impactar o fechamento do caixa

---

## 5.7 Pós-venda
Responsável pelas ações após emissão ou durante atendimento de exceções.

### Funções
- reimprimir cupom
- cancelar cupom
- troca e devolução
- consultar vendas

### Regras
- cancelamento exige permissão
- troca e devolução devem refletir estoque, financeiro e status do documento

---

## 5.8 Orçamentos e pendências
Responsável por registros que ainda não viraram venda concluída ou que ficaram com erro.

### Funções
- criar orçamento
- salvar orçamento
- converter orçamento em venda
- consultar pendências de faturamento
- consultar pendências de transmissão
- retransmitir manualmente

---

## 6. Fluxo principal da aplicação

## 6.1 Login
1. Usuário acessa a tela de login
2. Informa credenciais
3. Sistema valida o acesso
4. Sistema identifica caixa ou terminal disponível

### Resultado esperado
Usuário autenticado e apto a iniciar operação.

---

## 6.2 Abertura do caixa
1. Sistema verifica se existe sessão aberta
2. Se não houver, exige abertura
3. Operador informa valor inicial em dinheiro
4. Sistema registra a abertura
5. Caixa muda para status aberto

### Resultado esperado
Sessão de caixa ativa.

---

## 6.3 Caixa livre / tela principal
1. Sistema exibe a tela principal do PDV
2. Campo de leitura fica pronto para o próximo item
3. Não havendo venda em andamento, o PDV permanece em estado de espera

### Resultado esperado
Sistema pronto para iniciar uma venda.

---

## 6.4 Inclusão de produtos
1. Operador lê ou digita o código de barras
2. Sistema localiza o produto
3. Item é adicionado à venda
4. Total é recalculado
5. Operador repete o processo até finalizar

### Resultado esperado
Venda em andamento com lista de itens.

---

## 6.5 Finalização e recebimento
1. Operador aciona finalizar venda
2. Sistema abre a tela de recebimento
3. Operador informa uma ou mais formas de pagamento
4. Sistema valida o total recebido
5. Sistema calcula troco, se necessário

### Resultado esperado
Venda quitada financeiramente.

---

## 6.6 Aguardando validação
1. Sistema monta os dados fiscais da venda
2. Venda muda para status `aguardando_validacao`
3. Sistema processa a etapa fiscal

### Resultado esperado
Venda em fila de processamento fiscal.

---

## 6.7 Autorização
1. Documento é autorizado
2. Venda muda para status `autorizada`
3. Sistema registra número, protocolo e demais dados fiscais
4. Cupom pode ser impresso ou reimpresso depois
5. Sistema retorna ao estado de caixa livre

### Resultado esperado
Venda concluída com sucesso.

---

## 6.8 Pendência de transmissão
1. Se houver falha na transmissão, a venda entra em pendência
2. Sistema registra o erro
3. Operador ou supervisor pode acessar a fila de pendências
4. Sistema permite retransmitir manualmente

### Resultado esperado
Tratamento operacional de erros fiscais ou de comunicação.

---

## 7. Fluxos paralelos do menu de opções

## 7.1 Fechamento do caixa
### Fluxo
1. Operador acessa fechamento
2. Sistema apresenta resumo da sessão
3. Operador confere valores
4. Sistema calcula saldo esperado e diferença
5. Sessão é encerrada

### Dados importantes
- valor de abertura
- total vendido
- total por meio de pagamento
- sangrias
- reforços
- despesas
- saldo esperado
- saldo informado
- diferença

---

## 7.2 Reimprimir cupom
### Fluxo
1. Operador acessa a listagem de cupons
2. Seleciona a venda
3. Sistema gera nova impressão ou visualização

---

## 7.3 Cancelar cupom
### Fluxo
1. Operador localiza a venda emitida
2. Sistema valida permissão e prazo
3. Operador informa justificativa
4. Sistema processa o cancelamento
5. Documento e venda são atualizados

---

## 7.4 Ticket funcionário
### Fluxo provável
1. Operador informa funcionário
2. Sistema identifica benefício, convênio ou conta interna
3. Valor ou itens são vinculados ao registro
4. Sistema salva o lançamento

---

## 7.5 Sangria
### Fluxo
1. Operador informa valor
2. Informa motivo
3. Sistema registra retirada
4. Saldo esperado em dinheiro é reduzido

---

## 7.6 Reforço
### Fluxo
1. Operador informa valor
2. Informa motivo
3. Sistema registra entrada
4. Saldo esperado em dinheiro é aumentado

---

## 7.7 Pagamento de despesa
### Fluxo
1. Operador informa valor
2. Informa descrição ou motivo
3. Sistema registra despesa no caixa
4. Movimento aparece no fechamento

---

## 7.8 Troca / devolução
### Fluxo
1. Operador localiza venda anterior
2. Seleciona item ou pedido
3. Define operação de troca ou devolução
4. Sistema calcula diferença
5. Sistema aplica crédito, estorno ou nova cobrança

---

## 7.9 Orçamento
### Fluxo
1. Operador inicia orçamento
2. Inclui itens como numa venda
3. Salva orçamento sem faturar
4. Posteriormente converte orçamento em venda

---

## 7.10 Pendências de faturamento
### Fluxo
1. Sistema lista registros incompletos
2. Usuário visualiza o motivo
3. Sistema permite concluir, reprocessar ou cancelar

---

## 7.11 Vale desconto
### Fluxo provável
1. Operador informa o código do vale
2. Sistema valida saldo e validade
3. Valor é aplicado à venda
4. Saldo do vale é atualizado

---

## 7.12 Pendências de transmissão
### Fluxo
1. Sistema lista documentos com falha de envio
2. Usuário visualiza o erro
3. Pode retransmitir
4. Sistema atualiza o status após nova tentativa

---

## 8. Estados principais do sistema

## Estado do caixa
- fechado
- aberto
- em_fechamento

## Estado da venda
- em_andamento
- aguardando_pagamento
- aguardando_validacao
- autorizada
- rejeitada
- pendente_transmissao
- cancelada
- devolvida
- convertida_de_orcamento

## Estado do orçamento
- aberto
- convertido
- expirado
- cancelado

## Estado de pendência
- pendente
- em_reprocessamento
- resolvida
- falha_permanente

---

## 9. Entidades principais

## 9.1 Usuário
- id
- nome
- login
- senha_hash
- perfil_id
- ativo

## 9.2 Perfil
- id
- nome
- permissões

## 9.3 Caixa
- id
- nome
- terminal
- filial_id
- status

## 9.4 Sessão de caixa
- id
- caixa_id
- operador_abertura_id
- data_hora_abertura
- valor_abertura
- operador_fechamento_id
- data_hora_fechamento
- saldo_final_informado
- saldo_final_esperado
- diferenca
- status

## 9.5 Produto
- id
- codigo_barras
- sku
- descricao
- preco_venda
- estoque
- ativo

## 9.6 Venda
- id
- sessao_caixa_id
- operador_id
- cliente_id
- status
- subtotal
- desconto
- acrescimo
- total
- troco
- origem
- data_hora_inicio
- data_hora_finalizacao

## 9.7 Item da venda
- id
- venda_id
- produto_id
- codigo_barras
- descricao
- quantidade
- valor_unitario
- desconto_item
- total_item

## 9.8 Pagamento
- id
- venda_id
- forma_pagamento
- valor
- nsu
- autorizacao
- data_hora
- status

## 9.9 Documento fiscal
- id
- venda_id
- tipo
- numero
- serie
- chave_acesso
- protocolo
- xml
- status
- data_hora_autorizacao

## 9.10 Evento fiscal
- id
- documento_fiscal_id
- tipo_evento
- motivo
- protocolo
- usuario_id
- data_hora

## 9.11 Movimento de caixa
- id
- sessao_caixa_id
- tipo
- valor
- motivo
- operador_id
- data_hora

## 9.12 Orçamento
- id
- cliente_id
- status
- total
- validade
- data_hora_criacao
- data_hora_conversao

## 9.13 Vale desconto
- id
- codigo
- cliente_id
- valor_total
- valor_utilizado
- saldo
- validade
- status

## 9.14 Pendência de transmissão
- id
- referencia_tipo
- referencia_id
- payload
- status
- tentativas
- ultimo_erro
- data_hora_ultima_tentativa

---

## 10. Regras de negócio principais

1. Não é possível vender com o caixa fechado.
2. Toda venda deve estar vinculada a uma sessão de caixa aberta.
3. Toda ação crítica deve registrar operador, data e hora.
4. A venda só conclui quando o total for quitado.
5. Após o pagamento, a venda deve ir para etapa fiscal.
6. Se a autorização falhar, a venda deve ir para pendência ou rejeição.
7. Reimpressão não altera a venda, apenas reproduz o documento.
8. Cancelamento exige permissão e justificativa.
9. Sangria, reforço e despesa devem impactar o fechamento do caixa.
10. Orçamento não gera impacto fiscal até ser convertido.
11. Troca e devolução precisam refletir estoque, financeiro e histórico.
12. Pendências devem permitir reprocessamento manual.

---

## 11. Telas sugeridas para o Antigravity

1. Tela de login
2. Tela de abertura do caixa
3. Tela principal do PDV
4. Modal ou página de recebimento
5. Tela de aguardando validação
6. Tela de sucesso / autorizado
7. Menu de operações
8. Tela de fechamento
9. Tela de reimpressão
10. Tela de cancelamento
11. Tela de ticket funcionário
12. Tela de sangria
13. Tela de reforço
14. Tela de pagamento de despesa
15. Tela de troca / devolução
16. Tela de orçamento
17. Tela de pendências de faturamento
18. Tela de vale desconto
19. Tela de pendências de transmissão

---

## 12. Estrutura técnica recomendada para o MVP

### Front-end
- interface orientada a operação rápida
- foco em teclado e leitura de código de barras
- tela principal com poucos cliques
- modais para operações rápidas

### Back-end
Separar por serviços ou domínios:
- autenticação
- caixa
- vendas
- pagamentos
- fiscal
- operações de caixa
- pendências
- relatórios simples

### Persistência
Banco relacional com foco em:
- integridade transacional
- histórico de movimentos
- rastreabilidade mínima

---

## 13. Pontos que o PDF não define e precisam de decisão

O PDF mostra muito bem as telas e a sequência macro da operação, mas não detalha completamente as regras. Para o desenvolvimento, ainda será preciso decidir:

- haverá cliente identificado ou venda balcão padrão?
- terá controle de estoque em tempo real?
- cartão será manual ou integrado?
- pagamento misto será obrigatório?
- haverá emissão fiscal real ou apenas simulação no MVP?
- qual a janela de cancelamento?
- troca e devolução gerarão crédito, estorno ou ambos?
- pendências serão reprocessadas automaticamente ou só manualmente?
- orçamento terá validade automática?

---

## 14. Direcionamento para o Antigravity

Usar este PRD como base para construir:

- navegação entre telas
- estados da venda e do caixa
- modelo de dados principal
- regras mínimas de operação
- estrutura modular do sistema

O PDF deve ser tratado como referência visual e operacional, não como especificação fiscal completa.

---

## 15. Próximo passo recomendado

A partir deste arquivo, o ideal é gerar em seguida um material complementar com uma destas abordagens:

1. **Fluxo de navegação tela a tela**
2. **Modelo de dados em JSON**
3. **Prompt técnico completo para o Antigravity construir o sistema**
4. **Mapa de componentes da interface**
5. **Regras de negócio em formato mais técnico para implementação**
