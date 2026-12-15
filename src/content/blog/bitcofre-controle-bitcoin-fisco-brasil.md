---
title: 'BitCofre: Bitcoin, estratégia de acumulação e organização fiscal em um só lugar'
description: 'Conheça o BitCofre: um painel local-first para acompanhar patrimônio em Bitcoin, organizar aportes, conferir carteiras somente leitura e preparar informações para obrigações fiscais brasileiras.'
pubDate: '2026-12-14'
heroImage: 'https://raw.githubusercontent.com/Miranda3000-CPU/BitCofre/main/public/assets/demos/painel.png'
author: 'Jeiel Miranda'
---

Investir em Bitcoin ao longo do tempo parece simples: comprar, guardar e repetir. Na prática, a organização fica mais difícil à medida que surgem novas corretoras, carteiras próprias, aportes recorrentes, transferências, metas e obrigações fiscais.

O histórico pode acabar dividido entre planilhas, aplicativos de corretoras, exploradores de blocos e anotações. O resultado é uma visão fragmentada do patrimônio: quanto foi aportado? Qual é o preço médio? O saldo on-chain confere com o que foi registrado? Como organizar os dados necessários para a declaração?

Foi para reunir esse fluxo em uma única ferramenta que nasceu o **[BitCofre](https://github.com/Miranda3000-CPU/BitCofre)**: um painel local-first para acompanhar a acumulação de Bitcoin e organizar informações patrimoniais e fiscais no contexto brasileiro.

A proposta não é ser mais uma corretora, nem substituir uma carteira Bitcoin. É oferecer uma camada de organização e conferência para quem deseja acompanhar sua estratégia com mais clareza.

## O pitch: controle, contexto e autonomia

O BitCofre parte de uma ideia direta: **o investidor precisa enxergar o patrimônio como um conjunto, não como registros isolados em diferentes plataformas**.

A aplicação concentra quatro frentes:

- **Controle patrimonial:** saldo em BTC e satoshis, valor de referência em reais e dólares, preço médio e evolução dos aportes.
- **Disciplina de acumulação:** histórico de compras e vendas, plano mensal de DCA e reserva de liquidez para aproveitar quedas com critérios definidos.
- **Conferência on-chain:** consulta somente leitura de endereços Bitcoin ou chaves públicas estendidas, sem importar a seed.
- **Organização fiscal:** consolidação de informações para IRPF, acompanhamento de operações sujeitas à apuração mensal e indicadores relacionados à DeCripto.

A intenção é reduzir a distância entre o que foi comprado, o que está efetivamente registrado na blockchain e o que precisa ser organizado ao longo do ano.

## 1. Uma visão consolidada do patrimônio

![Painel principal do BitCofre, com visão do patrimônio e evolução da carteira](https://raw.githubusercontent.com/Miranda3000-CPU/BitCofre/main/public/assets/demos/painel.png)

O painel principal transforma os lançamentos em uma visão resumida da carteira. Em vez de consultar cada corretora ou somar operações manualmente, o usuário acompanha o total acumulado, o valor estimado em moeda fiduciária e a evolução do patrimônio.

O comparativo com o CDI acrescenta uma referência conhecida do mercado brasileiro. Ele ajuda a contextualizar o desempenho da estratégia ao longo do tempo, sem tratar o indicador como garantia de rentabilidade futura ou como comparação de risco equivalente.

O preço de mercado é uma referência externa e pode variar entre provedores e horários de consulta. Por isso, a cotação exibida deve ser entendida como estimativa de acompanhamento, não como preço garantido de execução.

## 2. Aportes e DCA: transformar intenção em histórico

![Tela de aportes, plano mensal de DCA e histórico do BitCofre](https://raw.githubusercontent.com/Miranda3000-CPU/BitCofre/main/public/assets/demos/aportes.png)

Uma estratégia de acumulação precisa de consistência e registro. O módulo de aportes permite registrar compras e vendas, manter informações como data, quantidade, valor, preço unitário, origem e plataforma, além de importar operações em lote por CSV ou JSON.

O plano mensal de DCA (*Dollar-Cost Averaging*) permite definir um valor de referência e distribuir percentuais entre Bitcoin e colchão de liquidez. O objetivo é organizar a execução de uma estratégia recorrente, sem depender de decisões improvisadas a cada oscilação do mercado.

O histórico também alimenta os cálculos de preço médio ponderado e os indicadores de evolução. Quanto mais completos e corretos forem os lançamentos, mais útil será a leitura produzida pelo painel.

## 3. Conferência de carteiras sem entregar a seed

![Módulo de carteiras do BitCofre, com consulta on-chain somente leitura](https://raw.githubusercontent.com/Miranda3000-CPU/BitCofre/main/public/assets/demos/carteiras.png)

Um dos pontos centrais do projeto é a conferência de carteiras próprias. O BitCofre aceita endereços Bitcoin e chaves públicas estendidas nos formatos xpub, ypub e zpub.

Com essas informações públicas, a aplicação deriva endereços compatíveis e consulta os dados on-chain para estimar saldo, atividade e histórico de transações. A conferência ajuda a identificar recebimentos que ainda não foram lançados no controle patrimonial.

**A seed phrase e as chaves privadas não são solicitadas pelo BitCofre.** A aplicação não assina transações nem movimenta fundos: a conexão é de consulta, não de custódia.

Há, porém, uma distinção importante sobre privacidade: ao consultar uma carteira, o aplicativo deriva os endereços no navegador e faz requisições às APIs públicas do Mempool.space e do Blockstream. Esses serviços recebem os endereços consultados e podem observar as consultas. Portanto, não enviar a seed não significa anonimato on-chain nem ausência de exposição de metadados.

## 4. O contexto fiscal brasileiro

![Módulo fiscal do BitCofre, com informações de IRPF, DARF e DeCripto](https://raw.githubusercontent.com/Miranda3000-CPU/BitCofre/main/public/assets/demos/fiscal.png)

A parte fiscal é um diferencial importante do BitCofre. O projeto organiza dados que normalmente exigem consolidação manual e apresenta indicadores relacionados a:

- **IRPF anual:** consolidação de saldo e custo de aquisição para apoiar o preenchimento de Bens e Direitos.
- **DARF 4600:** acompanhamento de vendas e estimativas de ganho de capital, conforme as classificações e regras implementadas.
- **DeCripto:** termômetros de movimentações e alertas relacionados às obrigações de informação previstas na regulamentação brasileira.

A aplicação também considera referências normativas como a Lei nº 14.754/2023 e as instruções da Receita Federal relacionadas a criptoativos.

É importante separar organização de dados de orientação tributária. O BitCofre é uma ferramenta de apoio: seus cálculos dependem da qualidade dos lançamentos, da classificação correta das operações e da legislação aplicável ao período. Os indicadores não substituem a conferência das regras vigentes, a documentação das operações ou a orientação de um profissional contábil ou tributário.

## 5. Local-first: os dados patrimoniais ficam no navegador

A arquitetura foi pensada para reduzir a dependência de uma conta em servidor central. Os registros de aportes, carteiras, metas, configurações e demais dados de trabalho são persistidos no armazenamento local do navegador (*localStorage*).

Também existe exportação do espaço de trabalho em JSON, permitindo manter uma cópia de segurança e transportar os dados. Essa característica traz autonomia, mas exige responsabilidade: limpar os dados do navegador, trocar de dispositivo ou perder o perfil pode comprometer o histórico se não houver backup.

O funcionamento local não significa que a aplicação seja totalmente offline. A cotação e a consulta on-chain dependem de serviços externos. O ponto central é que o histórico patrimonial principal não precisa ser enviado a uma conta em nuvem do BitCofre para ser utilizado.

## 6. Como o BitCofre se encaixa no dia a dia

Um fluxo possível de uso é:

1. Registrar os aportes e importar operações antigas.
2. Configurar o plano mensal de DCA e a distribuição desejada entre Bitcoin e liquidez.
3. Cadastrar endereços ou chaves públicas estendidas para conferir os saldos on-chain.
4. Comparar recebimentos identificados com o histórico de aportes e incorporar os registros que estiverem faltando, após conferência.
5. Acompanhar metas, preço médio, evolução patrimonial e indicadores fiscais.
6. Exportar periodicamente um backup JSON e manter os comprovantes das operações.

Esse fluxo aproxima três dimensões que costumam ficar separadas: estratégia de investimento, conferência técnica da blockchain e organização documental.

## 7. O que o BitCofre não pretende ser

Para entender corretamente a proposta, vale deixar claros alguns limites:

- Não é corretora, banco ou custodiante.
- Não solicita seed phrase e não assina nem transmite transações.
- Não substitui o Bitcoin Core nem um explorador independente.
- Não elimina a exposição de endereços aos provedores consultados durante a sincronização on-chain.
- Não substitui sistemas oficiais da Receita Federal nem valida, por si só, a situação tributária individual.
- Não garante rentabilidade, proteção contra volatilidade ou precisão absoluta de cotações externas.

Esses limites fazem parte do posicionamento: o BitCofre é uma ferramenta de acompanhamento e organização, não um intermediário financeiro.

## 8. Tecnologias e desenvolvimento

O projeto utiliza React, TypeScript e Vite. A lógica de cálculos patrimoniais fica separada da interface, enquanto módulos específicos cuidam de cotações, armazenamento local, importação e exportação de dados e consultas de carteiras.

Na parte de Bitcoin, a aplicação utiliza bibliotecas de derivação e validação de chaves públicas e consulta APIs compatíveis com o padrão Esplora. A persistência principal é feita no navegador, com exportação em JSON para backup.

O repositório também mantém rotinas de qualidade com ESLint, TypeScript, Jest, Prettier e validação de build. O objetivo é manter a evolução do produto verificável e facilitar contribuições.

## Acesse o BitCofre

O BitCofre reúne em um só lugar o acompanhamento da acumulação, a organização dos aportes, a conferência somente leitura de carteiras e a preparação de informações fiscais.

- **Código-fonte:** [github.com/Miranda3000-CPU/BitCofre](https://github.com/Miranda3000-CPU/BitCofre)
- **Demonstração visual:** disponível nas capturas do próprio repositório, na pasta [public/assets/demos](https://github.com/Miranda3000-CPU/BitCofre/tree/main/public/assets/demos).

A proposta é simples: dar ao investidor uma visão mais organizada do que acumulou, de onde vieram os números e quais informações ainda precisam de conferência. **Mais clareza para acompanhar Bitcoin, sem abrir mão da autonomia sobre os próprios dados.**

#Bitcoin #BitCofre #DCA #Autocustodia #Criptoativos #IRPF #DeCripto #OpenSource #React #TypeScript
