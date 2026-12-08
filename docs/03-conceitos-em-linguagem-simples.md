# 3. Os conceitos em linguagem simples

## 3.1 A ideia do TDABC em uma frase

TDABC é a sigla em inglês para custeio baseado em atividades e tempo. A ideia cabe em uma frase. O custo de uma atividade é o custo de uma hora de quem a executa multiplicado pelo tempo que ela consome. Se a hora do perfil (integrante técnico, requsitante, etc.) custa R$ 175,60 e o servidor dedica 36 horas de trabalho efetivo ao termo de referência, essa parcela do termo de referência custa 175,60 × 36 = R$ 6.321,60. O processo inteiro é a soma das suas etapas.

Para isso funcionar, precisamos de dois ingredientes: o custo da hora de trabalho de cada equipe, que a metodologia chama de CCR (taxa de custo da capacidade do recurso) e o tempo de cada etapa, coletado por questionário aplicado aos próprios servidores que as executam.

## 3.2 O custo de uma hora de trabalho (CCR)

Pegue tudo o que um servidor custa por ano: remuneração bruta, encargos patronais que o órgão recolhe sobre ela e benefícios como auxílio-alimentação, transporte e saúde. Divida pelo tempo que ele efetivamente tem disponível para produzir no ano. Some uma pequena parcela dos custos da estrutura, chamada de overhead (custos indiretos de estrutura, rateados por hora de capacidade disponível). O resultado é o custo de um minuto, ou de uma hora, daquele perfil de servidor:

<div style="border: 1px solid #cbd5e1; border-radius: 10px; background-color: #ffffff; padding: 18px; margin: 20px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; margin-bottom: 14px;">
    <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-top: 4px solid #164e87; border-radius: 8px; padding: 12px 14px; text-align: center; min-width: 145px;">
      <div style="font-weight: bold; color: #164e87; font-size: 14px;">Remuneração</div>
      <div style="font-size: 13.5px; color: #0f172a; margin-top: 4px;">R$ 180.000/ano</div>
    </div>
    <span style="display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; border: 2px solid #164e87; color: #164e87; font-weight: bold;">+</span>
    <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-top: 4px solid #164e87; border-radius: 8px; padding: 12px 14px; text-align: center; min-width: 145px;">
      <div style="font-weight: bold; color: #164e87; font-size: 14px;">Encargos 19,25%</div>
      <div style="font-size: 13.5px; color: #0f172a; margin-top: 4px;">R$ 34.650/ano</div>
    </div>
    <span style="display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; border: 2px solid #164e87; color: #164e87; font-weight: bold;">+</span>
    <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-top: 4px solid #164e87; border-radius: 8px; padding: 12px 14px; text-align: center; min-width: 145px;">
      <div style="font-weight: bold; color: #164e87; font-size: 14px;">Benefícios</div>
      <div style="font-size: 13.5px; color: #0f172a; margin-top: 4px;">R$ 14.000/ano</div>
    </div>
    <span style="display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; background-color: #164e87; color: #ffffff; font-weight: bold;">=</span>
    <div style="background-color: #eff6ff; border: 1px solid #93c5fd; border-top: 4px solid #164e87; border-radius: 8px; padding: 12px 16px; text-align: center; min-width: 175px;">
      <div style="font-weight: bold; color: #164e87; font-size: 14px;">Custo anual do recurso</div>
      <div style="font-size: 13.5px; font-weight: bold; color: #0f172a; margin-top: 4px;">R$ 228.650/ano</div>
    </div>
  </div>

  <div style="text-align: center; font-size: 13.5px; font-weight: bold; color: #164e87; margin: 8px 0 12px 0;">
    ↓ &nbsp;(&divide; 87.696 min · capacidade prática (MGI 70%))
  </div>

  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; margin-bottom: 12px;">
    <div style="background-color: #eff6ff; border: 1px solid #93c5fd; border-top: 4px solid #164e87; border-radius: 8px; padding: 12px 18px; text-align: center; min-width: 175px;">
      <div style="font-weight: bold; color: #164e87; font-size: 14px;">Custo de pessoal</div>
      <div style="font-size: 13.5px; color: #0f172a; margin-top: 4px;">R$ 2,6073/min</div>
    </div>
    <span style="display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; border: 2px solid #164e87; color: #164e87; font-weight: bold;">+</span>
    <div style="background-color: #fef9c3; border: 1px solid #fde047; border-top: 4px solid #eab308; border-radius: 8px; padding: 12px 18px; text-align: center; min-width: 175px;">
      <div style="font-weight: bold; color: #854d0e; font-size: 14px;">Overhead</div>
      <div style="font-size: 13.5px; color: #0f172a; margin-top: 4px;">R$ 0,3193/min</div>
    </div>
  </div>

  <div style="text-align: center; font-size: 16px; font-weight: bold; color: #15803d; margin: 4px 0 10px 0;">↓</div>

  <div style="max-width: 340px; margin: 0 auto 12px auto; background-color: #dcfce7; border: 1px solid #86efac; border-top: 4px solid #15803d; border-radius: 8px; padding: 12px 18px; text-align: center;">
    <div style="font-weight: bold; color: #166534; font-size: 15px;">CCR do perfil</div>
    <div style="font-size: 14px; font-weight: bold; color: #14532d; margin-top: 4px;">R$ 2,9266/min = R$ 175,60/h</div>
  </div>

  <div style="text-align: center; font-size: 12.5px; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 8px;">
    Exemplo: perfil Área Requisitante do Instituto Alfa · o overhead vem da aba Custos_Indiretos e entra igual para todos os perfis
  </div>
</div>

A mesma decomposição, em tabela, com a origem de cada componente:

| Componente | Valor | De onde vem |
| :--- | :--- | :--- |
| **Remuneração bruta anual (mediana do pool)** | R$ 180.000,00 | Folha de pagamento anual |
| **Encargos patronais (19,25% efetivos)** | R$ 34.650,00 | 180.000 × taxa efetiva da folha |
| **Benefícios anuais (mediana de quem recebe)** | R$ 14.000,00 | Folha de pagamento anual |
| **Custo anual total do recurso** | **R$ 228.650,00** | Soma das três linhas |
| **Custo de pessoal por minuto** | R$ 2,6073 | 228.650 ÷ 87.696 minutos |
| **Custo de estrutura por minuto** | R$ 0,3193 | Aba Custos_Indiretos |
| **CCR do perfil** | **R$ 2,9266/min**<br>**R$ 175,60/h** | Soma das duas linhas × 60 |

## 3.3 Capacidade prática: quanto tempo um servidor realmente tem

Ninguém produz 100% do expediente. Há pausas, interrupções, reuniões e transições entre tarefas, além de férias, feriados e afastamentos. O Ministério da Gestão e da Inovação padronizou, na metodologia de Dimensionamento da Força de Trabalho desenvolvida com a Universidade de Brasília, o Índice de Tempo Produtivo de 0,70 como fração produtiva realista:

<div style="border: 1px solid #cbd5e1; border-radius: 10px; background-color: #ffffff; padding: 18px; margin: 20px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <div style="text-align: center; font-weight: bold; color: #164e87; font-size: 14.5px; margin-bottom: 8px;">
    261 dias úteis &times; 8 horas = 2.088 horas teóricas no ano
  </div>
  <div style="border-top: 2px solid #164e87; border-left: 2px solid #164e87; border-right: 2px solid #164e87; height: 8px; margin-bottom: 8px;"></div>

  <div style="display: flex; flex-wrap: wrap; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; margin-bottom: 14px;">
    <div style="flex: 7 1 280px; background-color: #dcfce7; border-right: 2px dashed #15803d; padding: 14px; text-align: center;">
      <div style="font-weight: bold; color: #166534; font-size: 14.5px;">70% produtivo · fator de eficiência MGI</div>
      <div style="font-size: 13.5px; color: #14532d; margin-top: 4px;">1.461,6 horas = 87.696 minutos por servidor/ano</div>
    </div>
    <div style="flex: 3 1 180px; background-color: #f1f5f9; padding: 14px; text-align: center; display: flex; flex-direction: column; justify-content: center;">
      <div style="font-size: 13px; font-weight: bold; color: #475569;">30% · pausas, interrupções,</div>
      <div style="font-size: 13px; color: #475569;">transições entre tarefas</div>
    </div>
  </div>

  <div style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-top: 4px solid #164e87; border-radius: 8px; padding: 12px 16px;">
    <div style="font-weight: bold; color: #164e87; font-size: 14px; margin-bottom: 4px;">
      Por que 87.696 é fixo: é o denominador de todos os CCRs e do overhead.
    </div>
    <div style="font-size: 13.5px; color: #334155;">
      Mudar o fator quebra a comparabilidade com a referência federal; o padrão MGI já absorve as ineficiências de qualquer organização.
    </div>
  </div>
</div>

Note que os 261 dias correspondem ao ano civil menos os fins de semana, sem desconto de feriados, férias ou afastamentos. Esses períodos já estão absorvidos pelo fator de 0,70. Descontá-los da base de dias e aplicar o fator novamente produziria dupla contagem e reduziria indevidamente a capacidade, o que inflaria todos os custos.

A definição do índice consta da metodologia de Dimensionamento da Força de Trabalho do MGI com a UnB, versão 1, de 2023. Caso ele seja lido como fração produtiva apenas dos dias efetivamente trabalhados, a base correta seria de cerca de 221 dias e todo o custo apurado subiria em torno de 18%, de modo que a convenção aqui adotada é conservadora.

Como o CCR é inversamente proporcional à capacidade prática, alterar o índice desloca todo o custo apurado: com 0,80, por exemplo, o custo cai 12,5% sem que nada tenha mudado no processo. Quando a unidade dispuser de índice próprio, apurado e documentado, a pergunta 3 explica como usá-lo sem perder a comparação.

## 3.4 Overhead: por que o prédio entra na conta

O processo de contratação não acontece no vácuo. Consome sala iluminada, computador, rede, recepção, protocolo. Esses custos indiretos precisam entrar, mas da forma correta. O contraste abaixo, com os números do Instituto Alfa, mostra o porquê:

<div style="border: 1px solid #cbd5e1; border-radius: 10px; background-color: #ffffff; padding: 18px; margin: 20px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 12px;">
    <div style="background-color: #fef2f2; border: 1px solid #fca5a5; border-top: 4px solid #b91c1c; border-radius: 8px; padding: 16px;">
      <div style="font-weight: bold; color: #991b1b; font-size: 14.5px; margin-bottom: 8px;">
        ✖ CAMINHO ERRADO: dividir por processos
      </div>
      <div style="font-weight: bold; color: #0f172a; font-size: 14px; margin-bottom: 8px;">
        R$ 42 milhões &divide; 800 processos = R$ 52.500 por processo
      </div>
      <ul style="margin: 0 0 10px 0; padding-left: 18px; font-size: 13.5px; color: #334155;">
        <li>mais caro que o próprio trabalho no processo;</li>
        <li>metade dos processos no ano seguinte? o valor dobra;</li>
        <li>o custo fica refém do volume, não da estrutura.</li>
      </ul>
      <div style="font-weight: bold; color: #991b1b; font-size: 13.5px;">
        Resultado: número instável e não comparável
      </div>
    </div>

    <div style="background-color: #f0fdf4; border: 1px solid #86efac; border-top: 4px solid #15803d; border-radius: 8px; padding: 16px;">
      <div style="font-weight: bold; color: #166534; font-size: 14.5px; margin-bottom: 8px;">
        ✔ CAMINHO TDABC: dividir pela capacidade
      </div>
      <div style="font-weight: bold; color: #0f172a; font-size: 14px; margin-bottom: 8px;">
        R$ 42 mi &divide; (1.500 serv. &times; 87.696 min) = R$ 0,3193/min
      </div>
      <ul style="margin: 0 0 10px 0; padding-left: 18px; font-size: 13.5px; color: #334155;">
        <li>o R$/min entra no custo-hora de todos os perfis;</li>
        <li>cada processo carrega só a estrutura do tempo que usou;</li>
        <li>estável mesmo se o volume de processos variar.</li>
      </ul>
      <div style="font-weight: bold; color: #166534; font-size: 13.5px;">
        É o que a aba Custos_Indiretos faz automaticamente
      </div>
    </div>
  </div>

  <div style="text-align: center; font-size: 12.5px; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 8px;">
    Números do exemplo Instituto Alfa · a regra vale para qualquer porte de organização
  </div>
</div>

!!! warning "Atenção · a regra de ouro do TDABC"
    Nunca divida os custos indiretos pelo número de processos. O caminho certo é dividir pelo tempo total disponível da organização, ou seja, número de servidores multiplicado por 87.696 minutos, obtendo um valor por minuto que se incorpora ao custo-hora de todos os perfis. É assim que a aba Custos_Indiretos faz, automaticamente.

## 3.5 O que o número mede, e o que ele não é

Este ponto evita a frustração mais comum de quem apresenta o resultado à alta administração. O custo apurado expressa, em termos monetários, a capacidade de trabalho e de estrutura consumida para conduzir o processo. Ele não é desembolso adicional, porque a folha de pagamento e o contrato de limpeza seriam pagos de qualquer forma naquele exercício.

A consequência prática é direta. Suprimir um estudo técnico preliminar dispensável não devolve dinheiro ao Tesouro no mês seguinte. O que a supressão faz é liberar capacidade administrativa, que pode ser realocada a outras entregas ou absorver mais contratações com o mesmo efetivo. Essa capacidade liberada só se converte em economia orçamentária quando acompanhada de decisão sobre a estrutura de recursos, como o redimensionamento de equipes, a não recomposição de vagas ou a redução de contratos de apoio.

Ao reportar o resultado, portanto, prefira a formulação correta. Diga que a racionalização libera o equivalente a determinado número de servidores-ano (a capacidade de trabalho equivalente a um servidor durante um ano inteiro), e não que ela gera economia de caixa. A primeira afirmação se sustenta e a segunda não.

## 3.6 Por que mediana, e não média

Quando você pergunta a vários servidores quanto tempo leva uma etapa, quase sempre um ou dois respondem valores muito acima dos demais. Se usar a média, esses extremos puxam o resultado para cima e distorcem tudo. A mediana, que é o valor do meio da fila, resiste aos extremos e descreve melhor o servidor típico, o que importa porque distribuições de tempo são assimétricas à direita: há um piso natural de horas e não há teto.

!!! note "Exemplo trabalhado"
    Na etapa de estimativa de preços, sete servidores do Instituto Alfa responderam, para complexidade média: 20, 25, 28, 30, 32, 38 e 300 horas. A média seria 67,6 horas, mais do que o dobro do que qualquer servidor típico informou, por causa de uma única resposta. A mediana é 30 horas e representa fielmente o caso comum. A resposta de 300 horas fica sinalizada pelas regras de qualidade do Passo 6, mas a sua retirada deslocaria a mediana de 30 para 29 horas, apenas 3,3%, abaixo do limite de materialidade. Ela é mantida com registro, e o valor que vai para a planilha continua sendo 30 horas. Repare no que esse mesmo exemplo revela quando se olha para a dispersão em vez do centro: com sete respostas, a mediana de 30 horas convive com um intervalo que vai de 20 a 300 horas. O número é utilizável; a precisão que ele aparenta, não. O item 7.1 mostra como medir essa largura sem nenhuma fórmula e como levá-la ao resultado.

## 3.7 Quem responde, o que informa e como os tempos se somam

Três regras deste item decidem se o seu número será comparável com a referência federal. Elas são a causa mais frequente de resultado errado em replicações.

Primeira, o respondente informa apenas as horas que ele próprio dedicou à etapa, não o esforço da equipe inteira. O questionário orienta o cálculo de forma objetiva: estime as horas efetivamente trabalhadas por você, por dia, na atividade, e multiplique pelo número de dias úteis em que você efetivamente atuou nela. Nada de tempo de espera, tramitação, análise por outra unidade ou paralisação.

Segunda, dentro de cada perfil o tempo da etapa é a mediana dos respondentes daquele perfil. Nunca a soma deles, porque vários servidores do mesmo perfil descrevem o mesmo trabalho sob óticas diferentes. A mediana vale para o pregão e para a dispensa em razão do valor. No ciclo do plano de contratações anual, as horas são contadas de outra forma, descrita no item 3.10.

Terceira, entre perfis diferentes a agregação é aditiva. Se uma etapa é executada concomitantemente por mais de um perfil, o tempo da etapa é a soma das medianas de cada perfil, porque cada perfil é um recurso distinto, com CCR próprio. Agrupar todos os respondentes num único conjunto produziria um tempo sem perfil definido. Essa soma é feita no seu papel de trabalho, e o kit recebe apenas o total da etapa.

Nas etapas da Equipe de Planejamento da Contratação, o mesmo raciocínio se aplica aos três subperfis, integrante técnico, integrante requisitante e integrante administrativo: calcula-se a mediana de cada um e somam-se as três. O Anexo II traz a correspondência completa entre etapas e perfis.

!!! warning "Atenção · a exceção da dispensa"
    Na dispensa de licitação em razão do valor a regra é outra. A apuração usa a mediana global de todos os respondentes válidos da etapa na unidade, sem separação por perfil e sem soma, porque nas unidades menores os papéis se confundem na prática. Definido o tempo, o custo resulta da multiplicação pelo CCR do perfil que preponderantemente executa a etapa. Aplicar ao pregão a regra da dispensa, ou o contrário, inviabiliza a comparação com o resultado federal.

## 3.8 Baixa, média e alta complexidade

Um pregão para comprar café não custa o mesmo que um pregão para contratar uma fábrica de software. Por isso o questionário do pregão pede três estimativas de tempo por etapa: para um processo simples (BC), um típico (MC) e um complexo (AC).

No final, os três cenários são combinados pelos pesos que refletem a distribuição real dos seus processos. Se você não tiver essa distribuição, use os pesos federais de 2025, que já vêm pré-carregados: 26,9% de baixa, 64,6% de média e 8,5% de alta complexidade. As definições apresentadas ao respondente são exemplificativas:

| Complexidade | Descrição apenas exemplificativa |
| :--- | :--- |
| **Baixa (BC)** | Bens e serviços comuns e padronizados; baixo valor estimado (até R$ 500 mil) e baixo risco; menos de 10 itens; sem apoio técnico especializado; mercado fornecedor amplo e conhecido. |
| **Média (MC)** | Especificações que exigem adaptação, com alta heterogeneidade; entre 10 e 50 itens; valor estimado acima de R$ 500 mil e até R$ 5 milhões; risco moderado; exigência de área técnica para análises. |
| **Alta (AC)** | Objetos inovadores ou especificações construídas do zero; alta criticidade e alto risco; acima de 50 itens; valor estimado acima de R$ 5 milhões; equipe técnica especializada (obras, engenharia, TIC); mercado fornecedor complexo. |

Se quiser calcular os seus próprios pesos em vez de herdar os federais, classifique os processos homologados do seu exercício pelos critérios de valor e de quantidade de itens do quadro acima e apure a participação de cada faixa. A dispensa de licitação em razão do valor não usa cenários. Por ser um rito simplificado e mais homogêneo, o questionário pede um único tempo total por atividade.

## 3.9 Os nove perfis do processo

O custo é calculado por perfil de atuação, porque a hora de um procurador não custa o mesmo que a hora de um assistente administrativo. São nove perfis no pregão, aos quais as planilhas acrescentam três subperfis da Equipe de Planejamento.

No planejamento: a Área Requisitante, que identifica a necessidade e formaliza a demanda; a Equipe de Planejamento da Contratação, que elabora os estudos, o termo de referência e a estimativa de preços; o Setor de Orçamento e Finanças, que garante a dotação; e a Assessoria Jurídica, que emite o parecer.

Na seleção e formalização: o Agente de Contratação ou Pregoeiro, que conduz o certame; a Equipe de Apoio, que o auxilia; o Setor de Licitações, que gerencia editais e publicações; o Setor de Contratos, que cuida de minutas e formalização; e a Autoridade Competente, que adjudica e homologa. Na dispensa, seis desses perfis participam. Na sua organização, algumas dessas funções podem estar no mesmo setor ou nas mesmas pessoas, e o Passo 3 explica como mapear.

## 3.10 O ciclo do plano de contratações anual

O pregão e a dispensa medidos neste guia começam no documento de formalização da demanda, o DFD. O mesmo DFD alimenta o plano de contratações anual, o PCA. No plano, o setor de contratações reúne as demandas, agrupa as que têm o mesmo objeto, define o calendário e submete tudo à aprovação da autoridade competente. Esse trabalho ocorre antes da instrução de cada processo e também consome horas de servidores.

No Poder Executivo federal, o plano é obrigatório (art. 6º do Decreto nº 10.947/2022). Para os Comandos da Marinha, do Exército e da Aeronáutica, o cumprimento do decreto é dispensável (art. 1º, parágrafo único). Nos estados, no Distrito Federal e nos municípios, a Lei nº 14.133/2021 remete o plano ao regulamento de cada ente (art. 12, inciso VII). Só há ciclo a medir onde o plano é elaborado. O custo do pregão e da dispensa vale com ou sem plano.

O ciclo é medido pelo mesmo método. O custo de cada atividade continua sendo o tempo gasto multiplicado pelo custo-hora de quem a executa. As abas de parâmetros, de overhead e de CCR são as mesmas, e não há cenários de complexidade.

O kit não tem linha própria para o setor de contratações nem para a área técnica. Use o custo-hora da linha que corresponde à mesma equipe na sua estrutura, como o Setor de Licitações. Se nenhuma linha corresponder, calcule o custo-hora em papel de trabalho, pela fórmula da aba CCR_Perfis.

Três pontos mudam em relação ao pregão e à dispensa. O primeiro é o período medido. O plano é elaborado num ano e executado no seguinte, de modo que o ciclo de um mesmo plano atravessa dois anos. Meça o que a unidade fez no ano civil, com a mesma folha e a mesma despesa usadas no CCR. Nesse ano entram a elaboração e as revisões do plano seguinte e a execução e a prestação de contas do plano em vigor.

O segundo é o DFD. O tempo de elaborar o DFD já entra na primeira etapa do pregão e da dispensa. Ele fica fora do ciclo, para que o mesmo trabalho não seja contado duas vezes.

O terceiro é a forma de contar as horas. No pregão e na dispensa, usa-se a mediana, porque vários servidores descrevem o mesmo trabalho. No ciclo, cada servidor faz uma parte de um trabalho que acontece uma vez por ano. Por isso, nas atividades feitas uma vez no ciclo, as horas de quem participou se somam.

Nas atividades que se repetem, como analisar cada DFD ou preparar cada relatório de riscos, pergunte quanto tempo leva uma ocorrência. Tome a mediana das respostas e multiplique pelo número de ocorrências do ano, que o PGC ou os registros da unidade informam. O Anexo VI traz exemplos de atividades e a forma de contar cada uma.

### Exemplo trabalhado · o ciclo do PCA no Instituto Alfa

O exemplo simula uma unidade federal de porte médio, com 200 DFDs registrados no ano. Os volumes e as horas são hipóteses, porque o levantamento federal não mediu o ciclo. Os custos-hora são os da aba CCR_Perfis do kit, que ficam dentro da faixa observada nas 10 unidades do levantamento. No Instituto Alfa, a área técnica corresponde à Equipe de Planejamento, e o setor de contratações, ao Setor de Licitações.

| Atividade | Como contar | Horas | Custo-hora | Custo |
| :--- | :--- | :---: | :---: | :---: |
| **1 · Análise dos DFDs** | Área técnica: 200 DFDs × 2 h | 400 | R$ 175,60 | R$ 70.240,00 |
| **2 · Agregação, consolidação e calendário** | Setor: 160 + 140 + 120 + 100 h | 520 | R$ 134,80 | R$ 70.096,00 |
| **3 · Revisões do plano** | Setor: 2 revisões × 40 h | 80 | R$ 134,80 | R$ 10.784,00 |
| **4 · Verificação de aderência e alterações** | Setor: 150 demandas × 0,5 h + 20 alterações × 3 h | 135 | R$ 134,80 | R$ 18.198,00 |
| **5 · Relatórios de riscos e justificativas** | Setor: 3 relatórios × 16 h + 30 justificativas × 1 h | 78 | R$ 134,80 | R$ 10.514,40 |
| **6 · Aprovações e medidas de correção** | Autoridade: soma das horas | 26 | R$ 312,93 | R$ 8.136,18 |
| **Total do ciclo no ano** | | **1.239** | | **R$ 187.968,58** |

O ciclo custa R$ 187.968,58 por ano e consome 1.239 horas, ou 0,85 servidor-ano (1.239 ÷ 1.461,6). Só a elaboração do plano, até a aprovação, custa R$ 142.213,58: as linhas 1 e 2 e as 6 horas da autoridade na aprovação. O ciclo equivale a cerca de seis pregões do próprio Instituto Alfa, que custam R$ 30.876 cada.

!!! warning "Atenção · o ciclo do PCA não se soma ao custo do processo"
    O custo do ciclo é um valor por ano e não tem referência federal, porque o levantamento da CGU não o mediu. Não o some ao custo do pregão nem ao da dispensa. Isso misturaria um custo anual com um custo por processo e impediria a comparação com a régua federal.

    Se quiser o custo total de planejar e contratar no ano, faça a soma no total anual: custo do ciclo mais o número de pregões e de dispensas do ano multiplicado pelo custo de cada um. Registre na declaração de premissas as atividades medidas e a forma de contar cada uma.
