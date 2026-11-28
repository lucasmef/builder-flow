# Auditorias e decisões no BuilderFlow

## Antes de perguntar

Pesquise a regra pelo significado na spec, ADRs, auditorias, históricos e chats acessíveis. Confira autoria, data, escopo e correções posteriores. Código e testes explicam como funciona hoje. Toda escolha de negócio ou experiência sem fundamento em decisão do responsável pelo produto entra no histórico como dúvida. Reaproveite respostas que já cobrem o caso, verifique fatos técnicos por conta própria e reúna duplicatas. Se uma regra aprovada for descumprida, registre o defeito. Leve ao responsável apenas a parte que exige escolha.

## Escolha do canal

Conte as decisões independentes ainda pendentes depois da pesquisa. Com zero, prossiga sem entrevistar. **De uma a cinco, use o chat. A partir de seis, use o painel.** Conte uma única vez as dúvidas que a mesma resposta resolve integralmente. Não divida uma rodada maior em lotes de cinco para evitar o painel.

No chat, apresente as perguntas juntas, numeradas por ordem de impacto. Escreva um cenário curto e alternativas a, b, c… dentro de cada pergunta. Marque “Como é hoje” e “Recomendado” nas opções correspondentes, inclusive quando coincidirem. Dê um motivo breve. Se o estado atual for desconhecido, informe “Como é hoje: desconhecido”. Para proposta binária, escreva a regra por inteiro e aceite sim/não. Em lote, aceite respostas como “1a, 2b, 3c” ou “1 sim, 2 não”. Registre literalmente a resposta e a redação escolhida. Uma resposta parcial resolve apenas os itens identificados. Um “sim” isolado vale quando existe uma única proposta inequívoca.

Exemplo fictício de pergunta no chat:

**1. Ao arquivar uma campanha, o rascunho vinculado deve continuar editável?**

- **a. Manter o rascunho editável** · Como é hoje.
- **b. Abrir o rascunho somente para leitura** · Recomendado, para preservar o conteúdo arquivado.

## Painel de decisão

Use o [modelo de painel](painel-decisoes.html) com as dúvidas da rodada. Os exemplos incluídos são fictícios. Uma decisão por tela. Quando a escolha resolver várias dúvidas, liste-as sob a pergunta. Use uma coluna central de até 1040 px, com alternativas empilhadas. No desktop, mantenha respiro e ajuste o texto à janela para evitar rolagem, com teto de 25 px nas alternativas e cerca de 35 px na pergunta. No celular, permita rolagem normal.

No topo, uma linha fina reúne fluxo, ID, situação, resposta anterior quando houver, posição e navegação, Resumo e Ajuda ?. A barra de progresso vem abaixo. Depois vêm pergunta, cenário de uma ou duas linhas, alternativas curtas e observação. Os rótulos “Como é hoje” e “Recomendado” ficam nas alternativas, com motivo breve junto da recomendação. Para o estado desconhecido, acrescente “Como é hoje: desconhecido” ao cenário.

Na proposta binária, apresente “1 · Aprovar: <regra>” e “2 · Reprovo”, com o comportamento atual indicado quando conhecido. Em múltipla escolha, mostre apenas as alternativas. Clicar registra a ação indicada e avança. Digitar na observação já reprova, preserva o foco e desabilita a aprovação enquanto houver texto. Apagar todo o texto restaura a situação anterior. Enter na observação avança e Shift+Enter quebra a linha.

Fora do campo, 1–6 selecionam a opção, S/Y a recomendação e X/N a recusa. Tanto números quanto letras mostram a ação antes de Enter confirmar. Esc cancela. Um segundo caractere imprimível leva a sequência inteira à observação, mesmo após uma pausa. As setas navegam sem decidir. Ajuda ? ou a tecla ? abre “Esta decisão” (exemplos, fontes e exceções) e “Atalhos”. Esc fecha e devolve o foco. Os detalhes e atalhos ficam nessa janela. Dispense rodapé. Corrigir uma resposta preserva “Antes: …” no topo e no resumo. O resumo organiza aprovadas, reprovadas e pendentes em três colunas e permite voltar a cada item.

## Auditorias e responsáveis

- **Auditoria de regra de negócio.** Compare decisões com implementação e testes por fluxo, condição, resultado e exceção. Entregue divergências, dúvidas e evidência de cada achado.
- **Auditoria de usabilidade.** Execute tarefas representativas em desktop e celular. Confira entendimento, teclado, dados essenciais e recuperação de erros. Documente passos, impacto e evidência.
- **Verificação completa.** Faça ambas e percorra o fluxo da interface até os dados e consumidores. Identifique revisão, ambiente, casos de falha, permissões, integrações, resultados e lacunas.
- Para auditar, use normalmente duas leituras independentes do mesmo escopo, uma de GPT Sol ou Astra e outra de Claude Fable ou Opus. Consolide os achados com fontes, datas e modelos efetivamente usados. Se faltar uma leitura, registre qual. Para criar ou redesenhar layouts, use normalmente Claude Opus. O GPT faz ajustes pequenos no layout existente.

## Histórico e aceite

Mantenha um histórico versionado por fluxo em `specs/artifacts/<fluxo>/historico-de-decisoes.md`, vinculado à spec. Para cada pergunta guarde ID estável, data, versão, cenário, alternativas, recomendação, autores e fontes. Para cada resposta guarde autor, fala literal ou escolha exata, observação, data e hora com fuso quando disponíveis, canal, referência à mensagem e versão da pergunta. Preserve respostas recuperadas de chats, data de recuperação, correções e decisões substituídas. Quando não houver data ou fonte identificável, explicite a lacuna.

Vincule a regra aprovada à pergunta e ao critério ou teste da spec dona. Reformulações que mudem o resultado precisam de novo aceite. Trate reprovações com observação como material para reformular. No painel, registre as respostas antes de encerrar a sessão se o protótipo só as mantiver em memória.
