{
const s = sub({ id: 'lp', nome: 'Língua Portuguesa', prova: 'P1', sim: 13, cor: '#18c98b', icon: 'book' });

T(s, 'lp1', 'Compreensão e interpretação de textos', '1',
`<p><b>Compreender</b> é captar o que o texto <i>diz</i> (informação explícita). <b>Interpretar</b> é deduzir o que o texto <i>permite concluir</i> (informação implícita: pressupostos e subentendidos). O Cebraspe cobra muito a diferença entre o que o autor afirma e o que o candidato "acha".</p>
<p><b>Pressuposto</b> é a informação garantida por uma palavra do texto: "Ele <u>parou</u> de fumar" pressupõe que fumava. <b>Subentendido</b> depende do contexto e é de responsabilidade do leitor ("Está calor aqui", insinuando que se abra a janela).</p>
<p>Ao julgar um item, volte ao trecho citado, identifique a ideia central do parágrafo e verifique se o item <b>generaliza</b>, <b>restringe</b> ou <b>extrapola</b> o que foi dito.</p>`,
['Palavras absolutas no item ("sempre", "nunca", "apenas", "todos") costumam tornar o item ERRADO quando o texto é relativizado.',
 'O item pode trocar a causa pela consequência ou inverter quem pratica a ação: confira os papéis.',
 'Inferência válida é aquela que decorre necessariamente do texto, não a que é apenas plausível.',
 '"Depreende-se", "infere-se" e "conclui-se" pedem o implícito; "o autor afirma" pede o explícito.'],
['Regra dos 3 Es: o item <b>E</b>xtrapola, <b>E</b>strangula (restringe) ou <b>E</b>stá certo?', 'Leia o item antes do texto: você saberá o que procurar.']);

T(s, 'lp2', 'Tipos e gêneros textuais', '2',
`<p><b>Tipos textuais</b> são poucos e definidos pela estrutura linguística: <b>narrativo</b> (fatos no tempo, verbos de ação, pretérito perfeito), <b>descritivo</b> (características, verbos de ligação, adjetivos), <b>dissertativo-argumentativo</b> (tese + argumentos), <b>dissertativo-expositivo</b> (informa sem defender), <b>injuntivo</b> (instrução, imperativo) e <b>dialogal</b>.</p>
<p><b>Gêneros textuais</b> são ilimitados e definidos pela função social: notícia, editorial, crônica, receita, manual, ofício, relatório, artigo de opinião, charge, POP (procedimento operacional padrão) etc. Um mesmo gênero pode misturar tipos: uma crônica pode narrar e argumentar.</p>`,
['Editorial e artigo de opinião: predominância argumentativa.', 'Notícia: narrativa/expositiva, linguagem objetiva, 3ª pessoa.', 'Manual, receita e POP: injuntivos (verbos no imperativo ou infinitivo).', 'O Cebraspe pergunta "o texto é predominantemente..." — escolha a sequência dominante, não a única.'],
['Tipo = <b>forma</b> (poucos). Gênero = <b>função social</b> (infinitos).']);

T(s, 'lp3', 'Ortografia oficial', '3',
`<p>A ortografia segue o Acordo Ortográfico (vigente desde 2009, obrigatório desde 2016). Pontos mais cobrados:</p>
<ul><li><b>Trema</b>: abolido (linguiça, frequente), exceto em nomes próprios estrangeiros.</li>
<li><b>Ditongos abertos</b> "éi" e "ói" em paroxítonas perderam acento: ideia, assembleia, heroico, jiboia. Em oxítonas e monossílabos continua: herói, papéis, céu.</li>
<li><b>Hiatos "oo" e "ee"</b>: sem acento (voo, enjoo, creem, leem).</li>
<li><b>Hífen</b>: prefixo terminado em vogal + palavra iniciada por vogal igual leva hífen (micro-ondas, anti-inflamatório); vogais diferentes juntam (autoescola, infraestrutura). Prefixo + "r" ou "s" dobra a consoante (antissocial, contrarregra).</li>
<li><b>Porquês</b>: "por que" (pergunta/pelo qual), "por quê" (fim de frase), "porque" (explicação/causa), "porquê" (substantivo).</li></ul>`,
['Acentos diferenciais mantidos: pôde (passado) / pode; pôr (verbo) / por; têm/vêm (plural).', '"Para" (verbo parar) perdeu o acento.', 'Mal (advérbio, oposto de bem) x mau (adjetivo, oposto de bom).', 'Há (tempo passado / existir) x a (tempo futuro / distância).'],
['"Mau" e "bom" têm o mesmo número de letras.', 'Vogais IGUAIS se separam com hífen; vogais diferentes se juntam.']);

T(s, 'lp4', 'Coesão: referenciação, substituição e repetição', '4, 4.1',
`<p><b>Coesão</b> é a ligação entre as partes do texto. A <b>coesão referencial</b> retoma ou antecipa termos: <b>anáfora</b> retoma algo já dito ("O bombeiro chegou. <u>Ele</u> salvou a vítima"); <b>catáfora</b> antecipa ("Só quero <u>isto</u>: paz").</p>
<p>Mecanismos: pronomes (ele, este, isso, o qual), sinônimos e hiperônimos (o cão → o animal), elipse (omissão: "Cheguei cedo e ∅ saí tarde"), numerais e advérbios (lá, aí).</p>
<p>O Cebraspe pergunta muito: "o pronome X retoma o termo Y". Teste substituindo o pronome pelo termo e veja se o sentido se mantém.</p>`,
['"Este/esta/isto" anunciam o que vem (catáfora) ou retomam o último elemento citado; "esse/essa/isso" retomam o que foi dito.', 'Em "aquele... este", "este" retoma o elemento mais próximo e "aquele" o mais distante.', 'O pronome relativo "que" retoma o termo imediatamente anterior (antecedente), mas cuidado com antecedentes mais distantes.', 'Repetição intencional também é recurso coesivo (ênfase).'],
['Faça o teste da substituição: troque o pronome pelo referente e leia a frase.']);

T(s, 'lp5', 'Conectores e sequenciação textual', '4.1',
`<p>Os conectores (conjunções, locuções e advérbios) estabelecem relações lógicas. Grupos que mais caem:</p>
<ul><li><b>Adição</b>: e, nem, além disso, ademais.</li>
<li><b>Oposição/adversidade</b>: mas, porém, contudo, todavia, entretanto, no entanto.</li>
<li><b>Concessão</b>: embora, ainda que, mesmo que, conquanto, apesar de (o verbo vai para o subjuntivo).</li>
<li><b>Causa</b>: porque, visto que, já que, uma vez que, como (no início).</li>
<li><b>Conclusão</b>: logo, portanto, por isso, pois (deslocado após o verbo).</li>
<li><b>Explicação</b>: pois (antes do verbo), porque, que.</li>
<li><b>Condição</b>: se, caso, desde que (+ subjuntivo).</li>
<li><b>Finalidade</b>: para que, a fim de que.</li>
<li><b>Proporção</b>: à medida que, à proporção que. Não confundir com <b>"na medida em que"</b>, que é causal.</li></ul>`,
['Trocar "mas" por "embora" exige ajuste no modo verbal (indicativo → subjuntivo).', '"Pois" depois do verbo, entre vírgulas, é conclusivo ("Estudou; passará, pois, no concurso").', '"Uma vez que" + indicativo = causa; + subjuntivo = condição.', 'Substituições corretas mantêm o sentido E a correção gramatical: o Cebraspe exige as duas.'],
['MaPoCoTo-EntoNoen: Mas, Porém, Contudo, Todavia, Entretanto, No entanto = mesmo valor adversativo.']);

T(s, 'lp6', 'Emprego de tempos e modos verbais', '4.2',
`<p><b>Indicativo</b> expressa certeza (presente, pretérito perfeito, imperfeito, mais-que-perfeito, futuro do presente, futuro do pretérito). <b>Subjuntivo</b> expressa hipótese, dúvida, desejo (que eu faça, se eu fizesse, quando eu fizer). <b>Imperativo</b> expressa ordem ou pedido.</p>
<ul><li><b>Pretérito perfeito</b>: ação concluída ("O incêndio <u>foi</u> controlado").</li>
<li><b>Pretérito imperfeito</b>: ação habitual ou em curso no passado ("Ele <u>treinava</u> todo dia").</li>
<li><b>Mais-que-perfeito</b>: passado anterior a outro passado ("Quando chegamos, o fogo já <u>tinha cessado</u>/<u>cessara</u>").</li>
<li><b>Futuro do pretérito</b>: hipótese ou incerteza, comum em notícias ("O suspeito <u>teria</u> fugido") — atenua o compromisso com a informação.</li></ul>`,
['Correlação: "Se eu <b>tivesse</b> estudado, <b>teria</b> passado" (imperfeito do subjuntivo + futuro do pretérito).', '"Quando eu <b>vir</b>" (ver) e "quando eu <b>vier</b>" (vir) são futuros do subjuntivo diferentes.', 'Presente histórico: presente usado para narrar fatos passados, dando vivacidade.', 'Futuro do pretérito em notícia = informação não confirmada.'],
['Se + imperfeito do subjuntivo pede futuro do pretérito: SE FIZESSE → FARIA.']);

T(s, 'lp7', 'Emprego das classes de palavras', '5, 5.1',
`<p>São dez classes: substantivo, adjetivo, artigo, numeral, pronome, verbo (variáveis); advérbio, preposição, conjunção, interjeição (invariáveis).</p>
<p>O Cebraspe cobra a <b>classe pela função no contexto</b>: "o <u>andar</u> de cima" (substantivo), "Ele fala <u>alto</u>" (advérbio), "um prédio <u>alto</u>" (adjetivo).</p>
<p><b>O "que"</b> pode ser pronome relativo (substituível por "o qual"), conjunção integrante (introduz oração substantiva, substituível por "isso"), conjunção causal, comparativa, consecutiva etc. <b>O "se"</b> pode ser pronome apassivador ("Vendem-se casas"), índice de indeterminação do sujeito ("Precisa-se de bombeiros"), conjunção condicional ou integrante, pronome reflexivo.</p>`,
['Adjetivo antes ou depois do substantivo pode mudar o sentido: "grande homem" x "homem grande".', 'Advérbio modifica verbo, adjetivo ou outro advérbio e não varia ("meio cansada", não "meia").', 'Substantivação: qualquer palavra precedida de artigo vira substantivo ("o sim", "o porquê").'],
['Teste do "que" relativo: troque por "o qual/a qual". Funcionou? É pronome relativo.']);

T(s, 'lp8', 'Coordenação e subordinação', '5.2, 5.3',
`<p><b>Coordenação</b>: orações sintaticamente independentes. Coordenadas sindéticas: aditivas, adversativas, alternativas, conclusivas e explicativas. Assindéticas: sem conjunção ("Cheguei, vi, venci").</p>
<p><b>Subordinação</b>: uma oração exerce função sintática na outra.</p>
<ul><li><b>Substantivas</b> (função de substantivo): subjetiva, objetiva direta, objetiva indireta, completiva nominal, predicativa, apositiva. Ex.: "É importante <u>que você estude</u>" (subjetiva).</li>
<li><b>Adjetivas</b> (iniciadas por pronome relativo): <b>restritivas</b> (sem vírgula, limitam o antecedente) e <b>explicativas</b> (entre vírgulas, generalizam).</li>
<li><b>Adverbiais</b>: causais, concessivas, condicionais, conformativas, comparativas, consecutivas, finais, proporcionais, temporais.</li></ul>`,
['Retirar ou colocar vírgulas numa oração adjetiva muda o sentido (restritiva ↔ explicativa).', '"Os bombeiros, que estavam de folga, foram chamados" = todos estavam de folga. Sem vírgulas = só alguns.', 'Oração reduzida: verbo no infinitivo, gerúndio ou particípio, sem conectivo.'],
['Adjetiva <b>com</b> vírgula = <b>todos</b>; <b>sem</b> vírgula = <b>só alguns</b>.']);

T(s, 'lp9', 'Emprego dos sinais de pontuação', '5.4',
`<p><b>Vírgula — proibida</b> entre sujeito e verbo, verbo e complemento, nome e complemento nominal (na ordem direta).</p>
<p><b>Vírgula — obrigatória</b>: para isolar aposto explicativo, vocativo, oração adjetiva explicativa, expressões explicativas (isto é, ou seja), conjunções deslocadas (porém, portanto no meio da oração), separar elementos de enumeração e orações coordenadas assindéticas, e marcar a elipse do verbo ("Eu fui ao quartel; ele, ao hospital").</p>
<p><b>Vírgula — facultativa</b>: adjunto adverbial curto deslocado ("Hoje(,) haverá treino"). Adjunto longo deslocado: recomendável.</p>
<p><b>Ponto e vírgula</b> separa orações coordenadas extensas ou itens de enumeração. <b>Dois-pontos</b> introduzem explicação, enumeração, citação. <b>Travessões duplos</b> e <b>parênteses</b> podem substituir vírgulas que isolam termos intercalados.</p>`,
['Antes de "e" pode haver vírgula quando os sujeitos são diferentes ou há polissíndeto.', 'Item clássico do Cebraspe: "a supressão da vírgula prejudicaria a correção gramatical" — veja se a vírgula era obrigatória.', 'Substituir vírgulas por travessões ou parênteses geralmente mantém a correção.'],
['SUVECO: nunca separe <b>SU</b>jeito, <b>VE</b>rbo e <b>CO</b>mplemento com vírgula.']);

T(s, 'lp10', 'Concordância verbal e nominal', '5.5',
`<p><b>Verbal</b>: o verbo concorda com o sujeito em número e pessoa. Casos especiais:</p>
<ul><li>Sujeito posposto: o verbo concorda normalmente ("<u>Faltam</u> três viaturas").</li>
<li>Verbo <b>haver</b> no sentido de existir/acontecer ou tempo decorrido é impessoal: "<u>Houve</u> vários incêndios"; "<u>Deve haver</u> vítimas" (o auxiliar também fica no singular).</li>
<li><b>Fazer</b> indicando tempo é impessoal: "<u>Faz</u> dez anos".</li>
<li>Voz passiva sintética: "<u>Alugam-se</u> salas" (sujeito plural). Com preposição: "<u>Precisa-se</u> de voluntários" (sujeito indeterminado, singular).</li>
<li>"Um dos que": verbo no plural (preferencial).</li>
<li>Porcentagem: concorda com o numeral ou com o termo especificador ("30% da tropa <u>compareceu/compareceram</u>").</li></ul>
<p><b>Nominal</b>: adjetivo, artigo, numeral e pronome concordam com o substantivo. "É proibido entrada" x "É proibid<u>a a</u> entrada"; "meio-dia e meia" (hora); "anexo(s)", "obrigado(a)", "mesmo(a)", "quite(s)" variam; "menos" e "alerta" são invariáveis.</p>`,
['Haver = existir → singular. Existir → concorda ("Existem vítimas").', 'Com "se" + verbo transitivo direto, o verbo concorda com o sujeito paciente.', 'Bastante: adjetivo varia (bastantes provas), advérbio não (bastante cansados).'],
['Troque "haver" por "existir": se for possível, o "haver" fica no singular.']);

T(s, 'lp11', 'Regência verbal e nominal', '5.6',
`<p>Regência é a relação de dependência entre um termo (regente) e seu complemento (regido), muitas vezes mediada por preposição.</p>
<ul><li><b>Assistir</b>: ver = assistir <u>a</u> (VTI); ajudar = assistir alguém (VTD); morar = assistir em.</li>
<li><b>Aspirar</b>: cheirar = VTD; desejar = aspirar <u>a</u>.</li>
<li><b>Visar</b>: mirar/vistar = VTD; pretender = visar <u>a</u> (hoje aceita-se sem preposição).</li>
<li><b>Obedecer/desobedecer</b> <u>a</u>; <b>preferir</b> algo <u>a</u> outra coisa (nunca "mais do que").</li>
<li><b>Implicar</b> (acarretar) = VTD: "A falta implica punição".</li>
<li><b>Chegar/ir</b> <u>a</u> algum lugar (norma culta), não "em".</li>
<li><b>Proceder</b> (realizar) <u>a</u>: "procedeu-se à vistoria".</li>
<li><b>Lembrar/esquecer</b>: VTD sem pronome; pronominal com "de" ("Esqueci-me do prazo").</li></ul>
<p>Nominal: "apto <u>a</u>/para", "acessível <u>a</u>", "contrário <u>a</u>", "relativo <u>a</u>", "residente <u>em</u>".</p>`,
['A regência determina o uso do pronome relativo com preposição: "o filme <u>a que</u> assisti", "a lei <u>de que</u> falei".', 'Verbo transitivo indireto não admite voz passiva (exceção: obedecer, pagar, perdoar no uso consagrado).'],
['"Prefiro A a B" — nunca "prefiro mais A do que B".']);

T(s, 'lp12', 'Emprego do sinal indicativo de crase', '5.7',
`<p>Crase é a fusão da preposição <b>a</b> com o artigo <b>a(s)</b> ou com o "a" inicial de aquele(s), aquela(s), aquilo, a qual, as quais.</p>
<p><b>Ocorre</b>: termo regente exige "a" + palavra feminina que aceita artigo ("Fui <u>à</u> sede"); locuções adverbiais, prepositivas e conjuntivas femininas (à noite, às pressas, à medida que, à custa de); horas exatas ("às 14h"); expressão "à moda de" subentendida ("bife à milanesa").</p>
<p><b>Não ocorre</b>: antes de palavra masculina, verbo, pronomes pessoais e de tratamento (exceto senhora, senhorita, dona), "a" no singular diante de palavra no plural ("a vítimas"), entre palavras repetidas ("cara a cara"), antes de cidades sem determinante ("Vou a Maceió"; mas "Vou <u>à</u> Maceió das praias").</p>
<p><b>Facultativa</b>: antes de pronome possessivo feminino ("à/a minha equipe"), nomes próprios femininos de pessoas e após "até".</p>`,
['Teste: troque a palavra feminina por uma masculina. Se virar "ao", há crase.', 'Teste das cidades: "Vou a, volto da → crase há; vou a, volto de → crase pra quê?".', 'Distância: "a uma distância de 50 m" (sem crase); "à distância de 50 m" (determinada, com crase).'],
['"Volto DA? Crase HÁ. Volto DE? Crase pra quê?"']);

T(s, 'lp13', 'Colocação dos pronomes átonos', '5.8',
`<p>Pronomes átonos: me, te, se, o, a, lhe, nos, vos, os, as, lhes.</p>
<ul><li><b>Próclise</b> (antes do verbo) é obrigatória com palavras atrativas: negativas (não, nunca, ninguém), advérbios sem vírgula, pronomes relativos, indefinidos e demonstrativos, conjunções subordinativas, frases exclamativas/optativas ("Deus <u>o</u> proteja").</li>
<li><b>Ênclise</b> (depois do verbo): no início de frase ("Entregaram-<u>me</u> o relatório"), com verbo no imperativo afirmativo, no gerúndio e infinitivo impessoal.</li>
<li><b>Mesóclise</b> (no meio): só com futuro do presente ou do pretérito sem palavra atrativa ("Entregar-<u>lhe</u>-ei"; "Far-<u>se</u>-ia").</li></ul>
<p>Norma culta: não se inicia oração com pronome átono ("<s>Me</s> chamaram"). Nunca há ênclise com verbo no futuro.</p>`,
['Em locuções verbais, o pronome pode ficar depois do auxiliar com hífen ("vou-lhe dizer") ou depois do principal ("vou dizer-lhe").', 'Particípio não admite ênclise ("tinha-se feito", nunca "tinha feito-se").'],
['Palavra "ímã" (atrativa) puxa o pronome para antes do verbo.']);

T(s, 'lp14', 'Significação das palavras e substituição de termos', '6, 6.1, 6.2',
`<p>Sinônimos, antônimos, homônimos (sessão/seção/cessão; concerto/conserto), parônimos (descrição/discrição, eminente/iminente, ratificar/retificar, tráfego/tráfico), polissemia (mesma palavra, vários sentidos) e sentido denotativo (literal) x conotativo (figurado).</p>
<p>Itens de <b>reescrita</b> pedem que você verifique duas coisas: (1) o sentido original foi mantido? (2) a nova frase está gramaticalmente correta? Se uma das duas falhar, o item está ERRADO.</p>
<p>Ao substituir uma palavra, confira a <b>regência</b> da nova palavra, a <b>concordância</b> e o <b>valor semântico</b> do conectivo.</p>`,
['Eminente = ilustre; iminente = prestes a acontecer (risco iminente de desabamento).', 'Ratificar = confirmar; retificar = corrigir.', 'Infligir = aplicar (pena); infringir = violar (norma).', 'Mandado (ordem judicial) x mandato (período/representação).'],
['Ret<b>I</b>ficar = <b>I</b>nverter o erro (corrigir). Rat<b>A</b>ficar → <b>A</b>firmar.']);

T(s, 'lp15', 'Reorganização de períodos e níveis de formalidade', '6.3, 6.4',
`<p>Reescritas comuns: inverter a ordem das orações, transpor voz ativa ↔ passiva, transformar discurso direto ↔ indireto, trocar oração desenvolvida por reduzida.</p>
<p><b>Voz passiva analítica</b>: verbo ser + particípio ("O fogo <u>foi controlado</u> pela equipe"). O tempo do verbo "ser" deve ser o mesmo do verbo da ativa ("controlou" → "foi controlado"; "controlava" → "era controlado").</p>
<p><b>Níveis de formalidade</b>: a linguagem formal (padrão culto) evita gírias, contrações ("pra", "tá") e próclise em início de frase. Documentos oficiais (ofícios, relatórios) pedem impessoalidade, clareza, concisão e formalidade.</p>`,
['Discurso direto → indireto: presente vira pretérito imperfeito ("Eu estou cansado" → disse que estava cansado); "este" vira "aquele"; "aqui" vira "ali".', 'Deslocar adjunto adverbial para o início normalmente pede vírgula.', 'Reescrita que troca a ordem pode gerar ambiguidade: cuidado.'],
['Ativa → passiva: o objeto direto vira sujeito, e o verbo "ser" herda o tempo do verbo original.']);
}
