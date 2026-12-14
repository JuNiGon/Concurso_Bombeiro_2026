{
const s = sub({ id: 'qm', nome: 'Química', prova: 'P2', sim: 17, cor: '#7bd389', icon: 'flask' });

T(s, 'qm1', 'Estrutura atômica: partículas, número atômico e de massa', 'I 1, 1.1, 1.2',
`<p>O átomo tem um <b>núcleo</b> (prótons, carga +, e nêutrons, sem carga) e uma <b>eletrosfera</b> (elétrons, carga −). Massa de próton ≈ massa de nêutron ≈ 1.836 vezes a do elétron.</p>
<ul><li><b>Número atômico (Z)</b> = número de prótons; identifica o elemento.</li>
<li><b>Número de massa (A)</b> = prótons + nêutrons (A = Z + N).</li>
<li>Átomo neutro: elétrons = prótons. <b>Cátion</b> perdeu elétrons; <b>ânion</b> ganhou elétrons.</li>
<li><b>Isótopos</b>: mesmo Z (ex.: ¹H, ²H, ³H). <b>Isóbaros</b>: mesmo A. <b>Isótonos</b>: mesmo número de nêutrons. <b>Isoeletrônicos</b>: mesmo número de elétrons.</li>
<li><b>Massa atômica</b> de um elemento: média ponderada das massas de seus isótopos, em unidades de massa atômica (u).</li></ul>
<p>Modelos atômicos: Dalton (bola maciça), Thomson ("pudim de passas"), Rutherford (núcleo pequeno e denso, eletrosfera; experimento da folha de ouro), Bohr (níveis de energia quantizados).</p>`,
['Isó<b>t</b>opos: mesmo número de prótons. Isó<b>b</b>aros: mesma massa. Isóto<b>n</b>os: mesmo nêutron.', 'Rutherford concluiu que o átomo é, em grande parte, espaço vazio.'],
['Isó<b>P</b>os = <b>P</b>rótons; isó<b>B</b>aros = <b>B</b>alança (massa); isóto<b>N</b>os = <b>N</b>êutrons.']);

T(s, 'qm2', 'Massa molecular, mol, Avogadro e volume molar', 'I 1.3, 1.4',
`<p><b>Massa molecular</b>: soma das massas atômicas dos átomos da molécula. H₂O = 2(1) + 16 = 18 u. CO₂ = 12 + 2(16) = 44 u.</p>
<p><b>Mol</b>: quantidade de matéria que contém <b>6,02 × 10²³</b> entidades (constante de Avogadro). <b>Massa molar</b> (g/mol) é numericamente igual à massa molecular: 1 mol de água = 18 g.</p>
<p>n = m/M (número de mols = massa ÷ massa molar).</p>
<p><b>Volume molar</b>: 1 mol de qualquer gás ideal ocupa <b>22,4 L nas CNTP</b> (0 °C e 1 atm). Equação dos gases: PV = nRT.</p>`,
['18 g de água contêm 6,02 × 10²³ moléculas e 3 × 6,02 × 10²³ átomos.', 'O volume molar só vale para gases.'],
['1 mol = 6 × 10²³ = massa molar em gramas = 22,4 L de gás (CNTP).']);

T(s, 'qm3', 'Configuração eletrônica e tabela periódica', 'II 1, 1.1 a 1.4',
`<p><b>Diagrama de Linus Pauling</b> (ordem de energia): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p. Capacidade: s = 2, p = 6, d = 10, f = 14 elétrons.</p>
<p><b>Tabela periódica</b>: ordenada por <b>número atômico crescente</b> (lei periódica de Moseley). <b>Períodos</b> (7 linhas horizontais) = número de camadas. <b>Grupos/famílias</b> (18 colunas) = elementos com propriedades semelhantes (mesmo número de elétrons na camada de valência, para representativos).</p>
<ul><li>Grupo 1: metais alcalinos (Li, Na, K) — muito reativos com água.</li>
<li>Grupo 2: alcalinoterrosos (Be, Mg, Ca).</li>
<li>Grupo 16: calcogênios (O, S). Grupo 17: <b>halogênios</b> (F, Cl, Br, I). Grupo 18: <b>gases nobres</b> (estáveis, octeto completo).</li>
<li>Grupos 3 a 12: metais de transição.</li></ul>
<p>Propriedades periódicas: o <b>raio atômico</b> cresce para baixo e para a esquerda; <b>eletronegatividade</b> e <b>energia de ionização</b> crescem para cima e para a direita (o flúor é o mais eletronegativo).</p>`,
['O hidrogênio fica no grupo 1, mas não é metal alcalino.', 'Metais tendem a perder elétrons (cátions); ametais, a ganhar (ânions).'],
['Eletronegatividade: "<b>F O N Cl Br I S C P H</b>" — "Fui Ontem No Clube, Briguei I Saí Correndo Pro Hospital".']);

T(s, 'qm4', 'Ligações iônica e covalente; fórmulas de Lewis', 'III 1, 2, 3',
`<p><b>Regra do octeto</b>: átomos tendem a adquirir 8 elétrons na camada de valência (2 para H e He).</p>
<ul><li><b>Ligação iônica</b>: transferência de elétrons entre <b>metal</b> (perde, vira cátion) e <b>ametal</b> (ganha, vira ânion). Ex.: NaCl. Compostos iônicos: sólidos, altos pontos de fusão, conduzem corrente quando fundidos ou em solução aquosa.</li>
<li><b>Ligação covalente</b>: <b>compartilhamento</b> de pares de elétrons entre ametais (e hidrogênio). Pode ser simples, dupla ou tripla (N₂: N≡N). Polar (eletronegatividades diferentes, ex.: HCl) ou apolar (iguais, ex.: O₂).</li>
<li><b>Ligação metálica</b>: "mar de elétrons" livres; conduz eletricidade no estado sólido.</li></ul>
<p><b>Fórmula eletrônica (Lewis)</b>: mostra os elétrons de valência como pontos. <b>Estrutural</b>: mostra as ligações como traços (H–O–H). <b>Molecular</b>: mostra a quantidade de átomos (H₂O). <b>Iônica</b>: mostra os íons (Na⁺Cl⁻).</p>`,
['Metal + ametal = iônica. Ametal + ametal = covalente.', 'Água: covalente polar, geometria angular.'],
['Iônica = <b>I</b>ntercâmbio (doa e recebe). Covalente = <b>Co</b>mpartilha.']);

T(s, 'qm5', 'Número de oxidação (Nox)', 'III 4',
`<p>Nox é a carga real (íons) ou aparente (moléculas) de um átomo.</p>
<ul><li>Substância simples: Nox = 0 (O₂, Fe, H₂).</li>
<li>Soma dos Nox em um composto neutro = 0; em um íon = carga do íon.</li>
<li>Hidrogênio: +1 (exceto em hidretos metálicos: −1).</li>
<li>Oxigênio: −2 (exceto peróxidos: −1; OF₂: +2).</li>
<li>Metais alcalinos: +1; alcalinoterrosos: +2; alumínio: +3.</li>
<li>Halogênios em compostos binários (sem oxigênio): −1.</li></ul>
<p>Ex.: H₂SO₄ → 2(+1) + S + 4(−2) = 0 → S = +6. <b>Oxidação</b> = aumento do Nox (perda de elétrons). <b>Redução</b> = diminuição do Nox (ganho de elétrons).</p>`,
['Quem se oxida é o agente redutor; quem se reduz é o agente oxidante.', 'No KMnO₄, o Mn tem Nox +7.'],
['"PERDEU, OXIDOU; GANHOU, REDUZIU". Ou: <b>OIL RIG</b> (Oxidation Is Loss, Reduction Is Gain).']);

T(s, 'qm6', 'Reações inorgânicas: neutralização, dupla troca, simples troca e redox', 'IV 1',
`<ul><li><b>Síntese/adição</b>: A + B → AB.</li>
<li><b>Análise/decomposição</b>: AB → A + B (pirólise por calor, eletrólise por eletricidade, fotólise por luz).</li>
<li><b>Simples troca (deslocamento)</b>: A + BC → AC + B. Ocorre se A for mais reativo que B (Zn + 2HCl → ZnCl₂ + H₂). Metais mais reativos que o hidrogênio liberam H₂ com ácidos.</li>
<li><b>Dupla troca</b>: AB + CD → AD + CB. Ocorre se formar precipitado, gás ou eletrólito mais fraco (como água).</li>
<li><b>Neutralização</b>: ácido + base → sal + água (HCl + NaOH → NaCl + H₂O). É um tipo de dupla troca.</li>
<li><b>Oxirredução (redox)</b>: há transferência de elétrons e variação de Nox. A <b>combustão</b> é uma redox: o combustível se oxida e o comburente (O₂) se reduz.</li></ul>`,
['Toda reação de simples troca é de oxirredução.', 'Neutralização total: H⁺ + OH⁻ → H₂O.'],
['Simples troca = "o mais forte rouba o par".']);

T(s, 'qm7', 'Ácidos e bases', 'IV 2',
`<p><b>Arrhenius</b>: <b>ácido</b> libera <b>H⁺</b> (H₃O⁺) em água; <b>base</b> libera <b>OH⁻</b>.</p>
<p><b>Ácidos</b>: sabor azedo, pH &lt; 7, tornam incolor a fenolftaleína e avermelham o tornassol azul. Hidrácidos (sem oxigênio, terminam em -ídrico: HCl, ácido clorídrico) e oxiácidos (com oxigênio: H₂SO₄ sulfúrico, HNO₃ nítrico, H₂CO₃ carbônico). Fortes: HCl, HBr, HI, H₂SO₄, HNO₃.</p>
<p><b>Bases</b>: sabor adstringente, pH &gt; 7, tornam rosa a fenolftaleína. Nomenclatura: hidróxido de + cátion (NaOH, hidróxido de sódio = soda cáustica; Ca(OH)₂ = cal hidratada; Mg(OH)₂ = leite de magnésia). Bases de metais alcalinos e alcalinoterrosos são fortes (exceto Be e Mg). NH₄OH é base fraca.</p>
<p>Escala de pH (25 °C): 0 a 14; 7 é neutro.</p>`,
['Fenolftaleína: incolor em ácido, rosa em base.', 'Ácido sulfúrico é desidratante e corrosivo: dilua sempre ácido na água, nunca o contrário.'],
['"Ácido na água, nunca água no ácido."']);

T(s, 'qm8', 'Sais e óxidos', 'IV 2',
`<p><b>Sais</b>: compostos iônicos formados na neutralização; possuem cátion diferente de H⁺ e ânion diferente de OH⁻. Nomenclatura: ânion + de + cátion, trocando a terminação do ácido: -ídrico → -eto (HCl → cloreto), -ico → -ato (H₂SO₄ → sulfato), -oso → -ito (H₂SO₃ → sulfito). Ex.: NaCl (cloreto de sódio), CaCO₃ (carbonato de cálcio), NaHCO₃ (bicarbonato de sódio, usado em extintores de pó BC).</p>
<p><b>Óxidos</b>: compostos binários com oxigênio como elemento mais eletronegativo.</p>
<ul><li><b>Básicos</b> (metais alcalinos/alcalinoterrosos): CaO + H₂O → Ca(OH)₂.</li>
<li><b>Ácidos</b> (anidridos; ametais): CO₂, SO₃. SO₂/SO₃ e NOₓ causam a <b>chuva ácida</b>.</li>
<li><b>Neutros</b>: CO, NO, N₂O (não reagem com água, ácidos ou bases). O <b>monóxido de carbono (CO)</b> é tóxico: liga-se à hemoglobina e impede o transporte de oxigênio — principal causa de mortes em incêndios.</li>
<li><b>Anfóteros</b>: ZnO, Al₂O₃. <b>Peróxidos</b>: H₂O₂ (O com Nox −1).</li></ul>`,
['CO₂ é usado em extintores para fogo classe B e C (abafamento).', 'Ácido + óxido básico → sal + água.'],
['"Mosquito no bico do pato periquito": -ídrico → -eto; -ico → -ato; -oso → -ito.']);

T(s, 'qm9', 'Reação química, equação e balanceamento', 'V 1, 2',
`<p><b>Reação química</b>: transformação em que substâncias (<b>reagentes</b>) originam novas substâncias (<b>produtos</b>), com rearranjo de átomos. Evidências: liberação de gás, mudança de cor, formação de precipitado, liberação ou absorção de calor e luz.</p>
<p><b>Equação química</b>: representação simbólica (reagentes → produtos), com coeficientes estequiométricos e estados físicos (s, l, g, aq).</p>
<p><b>Lei de Lavoisier</b> (conservação das massas): "na natureza nada se cria, nada se perde, tudo se transforma" — a massa total se conserva em sistema fechado. <b>Balancear</b> é ajustar os coeficientes para que o número de átomos de cada elemento seja igual nos dois lados. Método das tentativas: comece por metais, depois ametais, depois H e O.</p>
<p>Ex.: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Reações <b>exotérmicas</b> liberam calor (combustão); <b>endotérmicas</b> absorvem.</p>`,
['Coeficientes indicam proporção em mols (e em volume, para gases nas mesmas condições).', 'Índices (subscritos) não podem ser alterados no balanceamento.'],
['Balanceamento: "MACHO" — Metais, Ametais, Carbono, Hidrogênio, Oxigênio.']);

T(s, 'qm10', 'Soluções e concentração (g/L e mol/L)', 'V 3',
`<p><b>Solução</b>: mistura homogênea de <b>soluto</b> (disperso) e <b>solvente</b> (dispersante; água é o "solvente universal").</p>
<ul><li><b>Concentração comum</b>: C = m_soluto / V_solução (g/L).</li>
<li><b>Concentração molar (molaridade)</b>: M = n_soluto / V_solução (mol/L), com n = m/MM.</li>
<li>Relação: C = M × massa molar.</li>
<li><b>Diluição</b>: adicionar solvente mantém a quantidade de soluto: C₁·V₁ = C₂·V₂.</li>
<li>Título/porcentagem em massa: τ = m_soluto/m_solução.</li></ul>
<p>Classificação pela solubilidade: insaturada, saturada (no limite do coeficiente de solubilidade) e supersaturada (instável, acima do limite).</p>`,
['Diluir para o dobro do volume reduz a concentração pela metade.', 'Volume em litros! 500 mL = 0,5 L.'],
['Diluição: "C·V antes = C·V depois".']);

T(s, 'qm11', 'Química do carbono: propriedades e cadeias carbônicas', 'VI 1, 1.1 a 1.4',
`<p>O carbono é <b>tetravalente</b> (faz 4 ligações), forma cadeias longas e estáveis e pode fazer ligações simples, duplas e triplas.</p>
<p><b>Classificação do carbono</b> na cadeia: <b>primário</b> (ligado a 1 carbono), <b>secundário</b> (2), <b>terciário</b> (3), <b>quaternário</b> (4).</p>
<p><b>Classificação das cadeias</b>:</p>
<ul><li>Aberta (acíclica/alifática) x fechada (cíclica).</li>
<li>Normal (reta) x ramificada.</li>
<li>Saturada (só ligações simples entre carbonos) x insaturada (dupla ou tripla entre carbonos).</li>
<li>Homogênea (sem heteroátomo entre carbonos) x heterogênea (O, N, S entre carbonos).</li>
<li>Cíclica aromática (anel benzênico) x alicíclica.</li></ul>`,
['Heteroátomo só torna a cadeia heterogênea se estiver ENTRE dois carbonos.', 'Insaturação refere-se a ligações entre carbonos.'],
['Carbono: "4 braços" sempre.']);

T(s, 'qm12', 'Funções orgânicas e nomenclatura IUPAC', 'VI 2, 2.1, 4',
`<p><b>Nomenclatura IUPAC</b>: prefixo (número de carbonos) + infixo (tipo de ligação) + sufixo (função). Prefixos: <b>met</b> (1), <b>et</b> (2), <b>prop</b> (3), <b>but</b> (4), <b>pent</b> (5), <b>hex</b> (6), <b>hept</b> (7), <b>oct</b> (8). Infixos: <b>an</b> (simples), <b>en</b> (dupla), <b>in</b> (tripla).</p>
<ul><li><b>Hidrocarboneto</b> (só C e H; sufixo -o): metano (gás natural), propano e butano (GLP), octano (gasolina). Apolares, insolúveis em água, inflamáveis.</li>
<li><b>Álcool</b> (–OH em carbono saturado; -ol): etanol, metanol (tóxico).</li>
<li><b>Fenol</b> (–OH ligado ao anel aromático).</li>
<li><b>Éter</b> (R–O–R'; "oxi"): metoxietano. Muito voláteis e inflamáveis.</li>
<li><b>Aldeído</b> (–CHO na ponta; -al): metanal (formol), etanal.</li>
<li><b>Cetona</b> (C=O no meio; -ona): propanona (acetona).</li>
<li><b>Ácido carboxílico</b> (–COOH; ácido ...-oico): ácido etanoico (acético, vinagre).</li>
<li><b>Amina</b> (derivada da NH₃; -amina): metilamina. <b>Amida</b> (–CONH₂; -amida): ureia.</li></ul>`,
['Aldeído: carbonila na ponta. Cetona: carbonila no meio.', 'Álcoois de cadeia curta são solúveis em água (ligação de hidrogênio).'],
['"<b>M</b>eu <b>E</b>u <b>P</b>osso <b>B</b>eber <b>P</b>ouco <b>H</b>oje <b>H</b>ein <b>O</b>k": met, et, prop, but, pent, hex, hept, oct.']);

T(s, 'qm13', 'Reações orgânicas: oxidação, redução e combustão', 'VI 3, 3.1, 3.2',
`<p><b>Combustão</b>: reação de oxirredução exotérmica entre um <b>combustível</b> e um <b>comburente</b> (geralmente O₂), iniciada por energia de ativação (<b>calor</b>) e mantida por <b>reação em cadeia</b> — os quatro elementos do <b>tetraedro do fogo</b>.</p>
<ul><li><b>Completa</b> (oxigênio suficiente): produz CO₂ + H₂O. Ex.: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Chama azulada.</li>
<li><b>Incompleta</b> (pouco oxigênio): produz <b>CO</b> (monóxido de carbono, tóxico) e/ou <b>C</b> (fuligem), além de água. Chama amarelada.</li></ul>
<p>Os métodos de extinção atacam um lado do tetraedro: <b>resfriamento</b> (calor), <b>abafamento</b> (comburente), <b>isolamento/retirada do material</b> (combustível) e <b>quebra da reação em cadeia</b> (agentes químicos como pó químico).</p>
<p><b>Oxidação</b> de álcoois: primário → aldeído → ácido carboxílico; secundário → cetona; terciário não se oxida (em condições brandas). <b>Redução</b>: processo inverso (ex.: hidrogenação de alcenos a alcanos).</p>
<p>Reatividade: alcanos são pouco reativos (reações de substituição); alcenos e alcinos são mais reativos (reações de adição).</p>`,
['A combustão incompleta é mais perigosa em ambientes fechados (CO).', 'Bafômetro antigo: oxidação do etanol a etanal com dicromato (mudança de cor).'],
['Tetraedro do fogo: Combustível, Comburente, Calor, Reação em cadeia — "3 C + R".']);
}
