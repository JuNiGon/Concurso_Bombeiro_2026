{
const s = sub({ id: 'mt', nome: 'Matemática', prova: 'P1', sim: 6, cor: '#ff8a3d', icon: 'calc' });

T(s, 'mt1', 'Conjuntos numéricos e operações', '1, 1.1',
`<p>ℕ (naturais: 0, 1, 2...) ⊂ ℤ (inteiros: ...−1, 0, 1...) ⊂ ℚ (racionais: frações a/b, b ≠ 0, incluindo decimais finitos e dízimas periódicas) ⊂ ℝ (reais). Os <b>irracionais</b> (√2, π) são reais não racionais.</p>
<ul><li>Sinais: (+)(+) = +, (−)(−) = +, (+)(−) = −.</li>
<li>Frações: para somar, iguale os denominadores (MMC). Para multiplicar, numerador × numerador e denominador × denominador. Para dividir, mantenha a primeira e multiplique pelo inverso da segunda.</li>
<li>Decimais: na multiplicação, some as casas decimais; na divisão, iguale as casas e elimine a vírgula.</li>
<li>Ordem: parênteses → potências/raízes → multiplicação/divisão → adição/subtração.</li>
<li>Dízima: 0,333... = 1/3; 0,1212... = 12/99.</li></ul>`,
['Todo inteiro é racional (5 = 5/1).', 'Divisão por zero não é definida.', 'MMC para somar frações; MDC para simplificar.'],
['Dízima simples: o período vai no numerador e um 9 para cada algarismo do período no denominador.']);

T(s, 'mt2', 'Razão, proporção e divisão proporcional', '2',
`<p><b>Razão</b> é o quociente a/b. <b>Proporção</b> é a igualdade de duas razões: a/b = c/d ⇔ a·d = b·c (produto dos meios = produto dos extremos).</p>
<p><b>Divisão diretamente proporcional</b>: dividir N em partes proporcionais a p, q, r → cada parte = N · (peso / soma dos pesos). Ex.: R$ 900 entre 2, 3 e 4 → 900/9 = 100 → 200, 300, 400.</p>
<p><b>Inversamente proporcional</b>: use os inversos dos pesos (1/p, 1/q...), tire o MMC e divida diretamente.</p>
<p>Escala = medida no desenho / medida real.</p>`,
['Grandezas diretamente proporcionais: quando uma dobra, a outra dobra (razão constante).', 'Inversamente proporcionais: quando uma dobra, a outra cai pela metade (produto constante).'],
['Divisão proporcional = "constante k": cada parte = k × peso.']);

T(s, 'mt3', 'Regra de três simples e composta', '3',
`<p><b>Simples</b>: duas grandezas. Monte a tabela, identifique se são direta ou inversamente proporcionais e resolva.</p>
<p>Ex.: 3 bombeiros fazem uma vistoria em 12 h. Quantas horas levariam 4 bombeiros? Mais bombeiros → menos horas (inversa): 3·12 = 4·x → x = 9 h.</p>
<p><b>Composta</b>: três ou mais grandezas. Coloque a incógnita numa coluna e compare cada grandeza com ela (direta ou inversa), mantendo as demais fixas. Monte: x = valor conhecido × (razões das diretas) × (razões invertidas das inversas).</p>`,
['Compare SEMPRE cada grandeza com a da incógnita, isoladamente.', 'Mais trabalhadores → menos dias (inversa); mais trabalho → mais dias (direta).'],
['Pergunte: "se aumentar isto, a resposta aumenta?" Sim = direta; não = inversa.']);

T(s, 'mt4', 'Porcentagem', '4',
`<p>x% = x/100. Para calcular 15% de 240: 0,15 × 240 = 36.</p>
<ul><li>Aumento de i%: multiplique por (1 + i). Aumento de 20% → ×1,20.</li>
<li>Desconto de i%: multiplique por (1 − i). Desconto de 30% → ×0,70.</li>
<li>Aumentos/descontos sucessivos: multiplique os fatores. +10% e depois +10% = 1,1 × 1,1 = 1,21 → aumento total de 21% (não 20%).</li>
<li>Aumento de 20% seguido de desconto de 20%: 1,2 × 0,8 = 0,96 → perda de 4%.</li>
<li>Variação percentual = (final − inicial)/inicial × 100.</li></ul>`,
['Porcentagens sucessivas não se somam: multiplicam-se.', 'Ponto percentual (p.p.) é diferença absoluta entre taxas: de 10% para 15% = +5 p.p. (+50% relativo).'],
['Fator multiplicador resolve tudo: aumento = 1 + taxa; desconto = 1 − taxa.']);

T(s, 'mt5', 'Juros simples', '5',
`<p>Os juros incidem sempre sobre o capital inicial: <b>J = C · i · t</b> e <b>M = C + J = C(1 + i·t)</b>.</p>
<p>Taxa e tempo devem estar na mesma unidade. Ex.: R$ 2.000 a 3% a.m. por 5 meses → J = 2000 × 0,03 × 5 = R$ 300; M = R$ 2.300.</p>
<p>O montante cresce em <b>progressão aritmética</b> (função afim, gráfico em reta).</p>
<p><b>Desconto simples comercial (por fora)</b>: D = N · i · t (sobre o valor nominal). <b>Racional (por dentro)</b>: D = A · i · t (sobre o valor atual), com A = N/(1 + i·t).</p>`,
['Taxas proporcionais no regime simples: 12% a.a. = 1% a.m.', 'Desconto comercial é sempre maior que o racional, nas mesmas condições.'],
['J = C·i·t → "JuCIT".']);

T(s, 'mt6', 'Juros compostos, capitalização e descontos', '5',
`<p>Os juros são incorporados ao capital a cada período ("juros sobre juros"): <b>M = C(1 + i)<sup>t</sup></b>.</p>
<p>Ex.: R$ 1.000 a 10% a.m. por 2 meses → 1000 × 1,1² = R$ 1.210 (nos simples seriam R$ 1.200).</p>
<p>O montante cresce em <b>progressão geométrica</b> (gráfico exponencial). Para t &lt; 1 período, o simples rende mais; em t = 1, são iguais; para t &gt; 1, o composto rende mais.</p>
<p><b>Capitalização</b> é o processo de incorporar os juros ao capital. <b>Desconto composto racional</b>: A = N/(1 + i)<sup>t</sup>. <b>Comercial</b>: A = N(1 − i)<sup>t</sup>.</p>`,
['Em 1 período, juros simples = compostos.', 'A prova costuma fornecer valores de potências (1,1³ = 1,331 etc.).'],
['Simples = soma (reta). Composto = multiplica (curva).']);

T(s, 'mt7', 'Taxas: nominal, efetiva, equivalente, proporcional, real e aparente', '6',
`<ul><li><b>Proporcionais</b> (regime simples): i₁/t₁ = i₂/t₂. 24% a.a. ↔ 2% a.m.</li>
<li><b>Equivalentes</b> (regime composto): produzem o mesmo montante: (1 + i_a) = (1 + i_m)¹². 1% a.m. ≈ 12,68% a.a.</li>
<li><b>Nominal</b>: período da taxa diferente do período de capitalização ("12% a.a. capitalizados mensalmente"). Não é a taxa que de fato incide.</li>
<li><b>Efetiva</b>: período da taxa igual ao da capitalização. Da nominal 12% a.a./mensal → 1% a.m. efetiva → 12,68% a.a. efetiva.</li>
<li><b>Aparente</b> (nominal em relação à inflação) e <b>real</b>: (1 + i_aparente) = (1 + i_real)(1 + inflação).</li></ul>`,
['Ganho de 10% com inflação de 10% → taxa real = 0%.', 'Taxa nominal se converte em efetiva por proporcionalidade; depois se capitaliza.'],
['Real: divida os fatores! (1 + aparente) ÷ (1 + inflação) − 1.']);
}

{
const s = sub({ id: 'rl', nome: 'Raciocínio Lógico e Analítico', prova: 'P1', sim: 6, cor: '#c05bff', icon: 'brain' });

T(s, 'rl1', 'Proposições simples e compostas', '1, 1.1',
`<p><b>Proposição</b> é uma sentença declarativa que pode ser julgada como verdadeira (V) ou falsa (F), nunca ambos. <b>Não são proposições</b>: perguntas, ordens, exclamações, sentenças abertas ("x + 2 = 5") e paradoxos ("Esta frase é falsa").</p>
<p>Conectivos: <b>¬</b> negação (não), <b>∧</b> conjunção (e), <b>∨</b> disjunção (ou), <b>⊻</b> disjunção exclusiva (ou... ou...), <b>→</b> condicional (se... então), <b>↔</b> bicondicional (se e somente se).</p>
<p>Na condicional P → Q, P é o <b>antecedente</b> (condição suficiente) e Q é o <b>consequente</b> (condição necessária). "Quando", "toda vez que" e "caso" também indicam condicional.</p>`,
['"Mas" e "nem" têm valor de conjunção (∧).', 'Número de linhas da tabela-verdade = 2ⁿ (n = proposições simples distintas).', 'O Cebraspe pergunta muito se uma frase "é proposição".'],
['Pergunta, ordem, exclamação ou variável sem valor = NÃO é proposição.']);

T(s, 'rl2', 'Tabelas-verdade', '1.2',
`<ul><li><b>P ∧ Q</b>: V só se ambas forem V.</li>
<li><b>P ∨ Q</b>: F só se ambas forem F.</li>
<li><b>P ⊻ Q</b>: V se tiverem valores diferentes.</li>
<li><b>P → Q</b>: F somente quando P é V e Q é F ("Vera Fischer é Falsa").</li>
<li><b>P ↔ Q</b>: V quando têm valores iguais.</li></ul>
<p><b>Tautologia</b>: sempre V (P ∨ ¬P). <b>Contradição</b>: sempre F (P ∧ ¬P). <b>Contingência</b>: depende dos valores.</p>`,
['Condicional com antecedente falso é sempre verdadeira.', 'Condicional com consequente verdadeiro é sempre verdadeira.'],
['VERA FISCHER: na condicional, só dá F quando é <b>V</b> → <b>F</b>.']);

T(s, 'rl3', 'Equivalências e negações', '1.3',
`<p><b>Equivalências</b> (mesma tabela-verdade):</p>
<ul><li>P → Q ≡ ¬Q → ¬P (contrapositiva: inverte e nega).</li>
<li>P → Q ≡ ¬P ∨ Q ("NEyMAR": nega a primeira, mantém a segunda, troca por "ou").</li>
<li>P ↔ Q ≡ (P → Q) ∧ (Q → P).</li></ul>
<p><b>Negações (De Morgan)</b>:</p>
<ul><li>¬(P ∧ Q) ≡ ¬P ∨ ¬Q.</li>
<li>¬(P ∨ Q) ≡ ¬P ∧ ¬Q.</li>
<li>¬(P → Q) ≡ P ∧ ¬Q ("MANÉ": MAntém a primeira E Nega a segunda).</li>
<li>¬(P ↔ Q) ≡ P ⊻ Q.</li></ul>
<p>Quantificadores: a negação de "Todo A é B" é "Algum A não é B"; de "Nenhum A é B" é "Algum A é B".</p>`,
['A negação de uma condicional NUNCA é outra condicional.', 'Q → P (recíproca) NÃO é equivalente a P → Q.', 'A negação de "todos" não é "nenhum".'],
['Negar condicional: MA-NÉ. Equivaler condicional: NE-Y-MAR ou contrapositiva.']);

T(s, 'rl4', 'Argumentação e relações arbitrárias', '2',
`<p><b>Argumento</b> = premissas + conclusão. É <b>válido</b> quando, se todas as premissas forem verdadeiras, a conclusão é necessariamente verdadeira (validade é sobre a forma, não sobre a verdade do conteúdo).</p>
<p>Formas válidas: <b>modus ponens</b> (P → Q; P; logo Q), <b>modus tollens</b> (P → Q; ¬Q; logo ¬P), silogismo hipotético (P → Q; Q → R; logo P → R), silogismo disjuntivo (P ∨ Q; ¬P; logo Q).</p>
<p>Inválidas: afirmar o consequente (P → Q; Q; logo P) e negar o antecedente (P → Q; ¬P; logo ¬Q).</p>
<p><b>Problemas de associação</b> (quem é quem, quem mora onde): monte uma tabela e preencha com as informações certas primeiro, depois elimine possibilidades.</p>`,
['Para testar validade: suponha a conclusão falsa e as premissas verdadeiras; se der contradição, o argumento é válido.', 'Diagramas de Venn resolvem argumentos com "todo", "algum" e "nenhum".'],
['Tabela de associação: X onde não pode; ✓ onde tem certeza; complete por eliminação.']);

T(s, 'rl5', 'Raciocínio sequencial, padrões, gráficos e tabelas', '3',
`<p>Sequências numéricas: identifique a lei de formação (soma constante = PA; multiplicação constante = PG; diferenças que crescem; alternância de duas sequências intercaladas).</p>
<ul><li>PA: aₙ = a₁ + (n − 1)r; soma Sₙ = (a₁ + aₙ)n/2.</li>
<li>PG: aₙ = a₁ · qⁿ⁻¹.</li>
<li>Sequências de letras: converta em posições no alfabeto (A=1, B=2...).</li>
<li>Calendário: o dia da semana se repete a cada 7 dias; um ano comum avança 1 dia da semana; bissexto, 2.</li></ul>
<p>Gráficos e tabelas: leia o título, as unidades e os eixos; calcule variações percentuais e médias com os dados do gráfico, sem extrapolar.</p>`,
['Ciclos: divida a posição pelo tamanho do ciclo e use o resto.', 'Em gráficos de pizza, os percentuais somam 100%.'],
['Termo 100 de um ciclo de 7: 100 ÷ 7 dá resto 2 → igual ao 2º termo.']);

T(s, 'rl6', 'Problemas de contagem', '4, 4.1',
`<p><b>Princípio fundamental da contagem</b>: se uma decisão tem m opções e outra, independente, tem n, há m × n possibilidades.</p>
<ul><li><b>Permutação</b>: ordenar n elementos: n!. Com repetição: n!/(a!b!...). Ex.: anagramas de BOMBEIRO? 8 letras, B e O repetem 2 vezes → 8!/(2!2!).</li>
<li><b>Arranjo</b> (a ordem importa): A(n,p) = n!/(n − p)!. Ex.: escolher comandante e subcomandante entre 10.</li>
<li><b>Combinação</b> (a ordem não importa): C(n,p) = n!/[p!(n − p)!]. Ex.: escolher 3 bombeiros entre 10 para uma equipe = 120.</li></ul>
<p>Princípio aditivo: casos que não ocorrem juntos se somam ("ou" → soma; "e" → multiplica).</p>`,
['Pergunte: trocar a ordem gera algo diferente? Sim = arranjo; não = combinação.', 'C(n,p) = C(n, n − p).'],
['Ordem importa? <b>A</b>rranjo (<b>A</b>tenção à ordem). Não importa? <b>C</b>ombinação (<b>C</b>onjunto).']);

T(s, 'rl7', 'Noções de probabilidade', '4.1',
`<p>P(A) = casos favoráveis / casos possíveis (espaço equiprovável). 0 ≤ P ≤ 1.</p>
<ul><li>Complementar: P(não A) = 1 − P(A).</li>
<li>União: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Mutuamente exclusivos: P(A ∩ B) = 0.</li>
<li>Independentes: P(A ∩ B) = P(A) · P(B).</li>
<li>Condicional: P(A|B) = P(A ∩ B)/P(B).</li></ul>
<p>Ex.: probabilidade de pelo menos uma cara em 3 lançamentos = 1 − (1/2)³ = 7/8.</p>`,
['"Pelo menos um" → use o complementar.', 'Retirada sem reposição altera o total a cada retirada.'],
['"E" multiplica, "OU" soma (descontando a interseção).']);

T(s, 'rl8', 'Falácias', '5',
`<p>Falácia é um argumento logicamente inválido que parece convincente.</p>
<ul><li><b>Ad hominem</b>: ataca a pessoa, não o argumento.</li>
<li><b>Apelo à autoridade</b> (ad verecundiam): "é verdade porque um famoso disse".</li>
<li><b>Apelo à maioria</b> (ad populum): "todo mundo faz, logo é certo".</li>
<li><b>Apelo à ignorância</b>: "ninguém provou que é falso, logo é verdadeiro".</li>
<li><b>Espantalho</b>: distorce o argumento do outro para refutá-lo.</li>
<li><b>Falso dilema</b>: apresenta só duas opções quando há outras.</li>
<li><b>Generalização apressada</b>: conclui sobre o todo a partir de poucos casos.</li>
<li><b>Post hoc</b>: "aconteceu depois, logo foi causado por isso".</li>
<li><b>Petição de princípio</b> (raciocínio circular): a conclusão está nas premissas.</li>
<li><b>Ladeira escorregadia</b>: um passo levaria inevitavelmente a consequências extremas.</li></ul>`,
['Ad hominem e apelo à autoridade são os mais cobrados.', 'Correlação não é causalidade (post hoc).'],
['Ataca o <b>homem</b>? Ad <b>homin</b>em. Ataca uma versão distorcida? <b>Espantalho</b>.']);

T(s, 'rl9', 'Noções de estatística', '6',
`<ul><li><b>Média aritmética</b>: soma dos valores ÷ quantidade.</li>
<li><b>Moda</b>: valor mais frequente (pode haver mais de uma ou nenhuma).</li>
<li><b>Mediana</b>: valor central do rol ordenado; se a quantidade for par, média dos dois centrais.</li>
<li><b>Variância</b>: média dos quadrados dos desvios em relação à média. <b>Desvio-padrão</b>: raiz quadrada da variância; mede a dispersão.</li></ul>
<p>Propriedades: somar uma constante a todos os valores soma a constante à média, mas não altera o desvio-padrão. Multiplicar todos por k multiplica a média e o desvio-padrão por k (e a variância por k²).</p>`,
['A mediana não é afetada por valores extremos; a média é.', 'Desvio-padrão zero = todos os valores iguais.'],
['Somar constante: média muda, dispersão NÃO. Multiplicar: as duas mudam.']);
}
