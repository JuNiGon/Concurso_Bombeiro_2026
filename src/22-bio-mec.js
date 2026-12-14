{
const s = sub({ id: 'bi', nome: 'Biologia', prova: 'P2', sim: 20, cor: '#2ec4b6', icon: 'leaf' });

T(s, 'bi1', 'Classificação dos seres vivos', '1',
`<p>Hierarquia taxonômica (Lineu): <b>Reino → Filo → Classe → Ordem → Família → Gênero → Espécie</b>. Acima do reino, há os <b>domínios</b>: Bacteria, Archaea e Eukarya.</p>
<p><b>Nomenclatura binomial</b>: gênero (maiúscula) + epíteto específico (minúscula), em itálico ou sublinhado: <i>Homo sapiens</i>, <i>Aedes aegypti</i>.</p>
<p>Cinco reinos (Whittaker): <b>Monera</b> (procariontes: bactérias e cianobactérias), <b>Protista</b> (protozoários e algas), <b>Fungi</b> (heterótrofos por absorção, parede de quitina), <b>Plantae</b> (autótrofos fotossintetizantes, parede de celulose) e <b>Animalia</b> (heterótrofos por ingestão, multicelulares). <b>Vírus</b> são acelulares e não pertencem a nenhum reino.</p>`,
['Espécie: indivíduos que se cruzam e geram descendentes férteis.', 'Fungos não fazem fotossíntese e armazenam glicogênio.'],
['"<b>R</b>ei <b>F</b>ilipe <b>C</b>omeu <b>O</b> <b>F</b>ilé <b>G</b>ordo <b>E</b>nsopado": Reino, Filo, Classe, Ordem, Família, Gênero, Espécie.']);

T(s, 'bi2', 'Célula: procariota, eucariota e organelas', '2, 2.1, 2.2, 2.3',
`<p><b>Procariota</b>: sem núcleo organizado (DNA disperso no citoplasma, nucleoide), sem organelas membranosas; tem ribossomos, membrana e geralmente parede celular. Ex.: bactérias. <b>Eucariota</b>: núcleo delimitado por carioteca e organelas membranosas (animais, plantas, fungos, protistas).</p>
<ul><li><b>Membrana plasmática</b>: bicamada lipoproteica, permeabilidade seletiva.</li>
<li><b>Mitocôndria</b>: respiração celular, produção de ATP.</li>
<li><b>Cloroplasto</b> (vegetais): fotossíntese.</li>
<li><b>Ribossomo</b>: síntese de proteínas (presente em procariotos e eucariotos).</li>
<li><b>Retículo endoplasmático</b>: rugoso (com ribossomos, proteínas) e liso (lipídios, desintoxicação).</li>
<li><b>Complexo de Golgi</b>: armazena, modifica e secreta substâncias; forma o acrossomo.</li>
<li><b>Lisossomo</b>: digestão intracelular. <b>Peroxissomo</b>: decompõe H₂O₂.</li>
<li><b>Vacúolo</b>: grande nas células vegetais (armazenamento e turgor). <b>Parede celular</b>: celulose (plantas), quitina (fungos).</li>
<li><b>Centríolos</b>: divisão celular em células animais.</li></ul>`,
['Célula vegetal: parede de celulose, cloroplastos e vacúolo grande; geralmente sem centríolos.', 'Ribossomo é a única organela comum a procariotos e eucariotos.'],
['<b>Mito</b>côndria = <b>Moto</b>r (energia).']);

T(s, 'bi3', 'Fisiologia, posição anatômica, divisões do corpo e quadrantes abdominais', '3, 3.1 a 3.4',
`<p><b>Fisiologia</b> estuda as funções dos órgãos e sistemas; <b>anatomia</b> estuda a estrutura.</p>
<p><b>Posição anatômica</b>: corpo ereto, face voltada para a frente, olhar no horizonte, membros superiores estendidos ao lado do tronco com as <b>palmas voltadas para a frente</b>, pés juntos e paralelos. Termos: <b>medial</b> (perto da linha média) x <b>lateral</b>; <b>proximal</b> (perto da raiz do membro) x <b>distal</b>; <b>superior/cranial</b> x <b>inferior/caudal</b>; <b>anterior/ventral</b> x <b>posterior/dorsal</b>.</p>
<p><b>Planos</b>: sagital (divide em direita e esquerda), frontal/coronal (anterior e posterior), transversal/horizontal (superior e inferior). <b>Divisões do corpo</b>: cabeça, pescoço, tronco (tórax e abdome) e membros.</p>
<p><b>Quadrantes abdominais</b> (linhas cruzando na cicatriz umbilical):</p>
<ul><li><b>Superior direito</b>: fígado, vesícula biliar, parte do duodeno e do pâncreas.</li>
<li><b>Superior esquerdo</b>: estômago, baço, parte do pâncreas.</li>
<li><b>Inferior direito</b>: apêndice, ceco, ovário direito.</li>
<li><b>Inferior esquerdo</b>: cólon sigmoide, ovário esquerdo.</li></ul>`,
['Direita e esquerda são sempre as da VÍTIMA, não do socorrista.', 'Dor no quadrante inferior direito sugere apendicite.'],
['Fígado fica à <b>D</b>ireita (Direito = Detox). Baço fica à <b>E</b>squerda.']);

T(s, 'bi4', 'Sistema tegumentar e sistema muscular', '3.5, 3.6',
`<p><b>Tegumentar</b>: pele e anexos (pelos, unhas, glândulas sebáceas e sudoríparas). A pele tem <b>epiderme</b> (epitélio estratificado, avascular, com queratina e melanócitos), <b>derme</b> (tecido conjuntivo, vasos, nervos, folículos) e, abaixo, a <b>hipoderme</b> (tecido adiposo). Funções: proteção, termorregulação (suor e vasodilatação), sensibilidade, síntese de vitamina D.</p>
<p>Queimaduras: <b>1º grau</b> (epiderme; vermelhidão e dor), <b>2º grau</b> (epiderme e parte da derme; bolhas), <b>3º grau</b> (todas as camadas; pele esbranquiçada ou carbonizada, pouca dor pela destruição de terminações nervosas).</p>
<p><b>Muscular</b>: três tipos de tecido: <b>estriado esquelético</b> (voluntário, multinucleado), <b>estriado cardíaco</b> (involuntário, discos intercalares) e <b>liso</b> (involuntário, vísceras e vasos). A contração depende de actina, miosina, cálcio e ATP.</p>`,
['Unhas e pelos são formados por queratina.', 'Queimadura de 3º grau pode ser indolor no centro da lesão.'],
['Pele em camadas: <b>E</b>-<b>D</b>-<b>H</b> = Epiderme, Derme, Hipoderme (de fora para dentro).']);

T(s, 'bi5', 'Sistema esquelético', '3.7',
`<p>Funções: sustentação, proteção de órgãos, movimento (com os músculos), produção de células do sangue (<b>medula óssea vermelha</b>), reserva de cálcio e fósforo. Adulto: <b>206 ossos</b>.</p>
<p><b>Divisão</b>: <b>esqueleto axial</b> (crânio, coluna vertebral, costelas e esterno) e <b>apendicular</b> (cinturas escapular e pélvica e membros).</p>
<p><b>Crânio</b>: protege o encéfalo (frontal, parietais, temporais, occipital, esfenoide, etmoide). <b>Coluna vertebral</b>: 33 vértebras — 7 cervicais, 12 torácicas, 5 lombares, sacro (5 fundidas) e cóccix (4 fundidas). Protege a medula espinal.</p>
<p><b>Articulações</b>: <b>fibrosas/sinartroses</b> (imóveis, suturas do crânio), <b>cartilaginosas/anfiartroses</b> (pouco móveis, entre vértebras, sínfise púbica) e <b>sinoviais/diartroses</b> (móveis, joelho, ombro, cotovelo).</p>
<p>Ossos longos: fêmur (o maior), úmero, rádio e ulna, tíbia e fíbula. Fraturas fechadas ou expostas exigem imobilização na posição encontrada.</p>`,
['Lesão de coluna cervical: imobilize com colar e prancha (risco de lesão medular).', 'O fêmur é o maior e mais resistente osso do corpo.'],
['Vértebras: "café da manhã às 7, almoço às 12, jantar às 5" — 7 cervicais, 12 torácicas, 5 lombares.']);

T(s, 'bi6', 'Sistema respiratório', '3.8',
`<p>Função: <b>trocas gasosas</b> (captar O₂ e eliminar CO₂). Órgãos: fossas nasais (filtram, aquecem e umedecem o ar) → faringe → laringe (com a <b>epiglote</b>, que fecha a passagem durante a deglutição, e as cordas vocais) → traqueia → brônquios → bronquíolos → <b>alvéolos</b> (onde ocorre a <b>hematose</b>, por difusão).</p>
<p><b>Mecanismo</b>: na <b>inspiração</b>, o <b>diafragma contrai e desce</b> e os intercostais elevam as costelas; o volume torácico aumenta e a pressão interna cai, fazendo o ar entrar. Na <b>expiração</b>, o diafragma relaxa e sobe, e o ar sai.</p>
<p>O controle da frequência respiratória é feito pelo <b>bulbo</b>, sensível principalmente ao aumento de <b>CO₂</b> (queda do pH) no sangue. Frequência normal do adulto: ~12 a 20 incursões por minuto.</p>`,
['O CO se liga à hemoglobina com afinidade ~200 vezes maior que o O₂ (carboxiemoglobina).', 'O pulmão direito tem 3 lobos; o esquerdo, 2 (espaço para o coração).'],
['Inspira: diafragma <b>desce</b> (contrai). Expira: diafragma <b>sobe</b> (relaxa).']);

T(s, 'bi7', 'Sistema cardiovascular', '3.9',
`<p>Funções: transporte de O₂, nutrientes, hormônios, defesa e regulação térmica. <b>Sangue</b>: plasma + hemácias (O₂, hemoglobina), leucócitos (defesa) e plaquetas (coagulação).</p>
<p><b>Coração</b>: 4 cavidades (2 átrios e 2 ventrículos). Lado direito: sangue venoso; esquerdo: arterial. Valvas: tricúspide (direita), mitral/bicúspide (esquerda), pulmonar e aórtica. <b>Movimentos</b>: <b>sístole</b> (contração) e <b>diástole</b> (relaxamento). O marca-passo natural é o <b>nó sinoatrial</b>.</p>
<p><b>Vasos</b>: <b>artérias</b> levam sangue <b>do coração</b> (paredes espessas, alta pressão); <b>veias</b> levam <b>ao coração</b> (valvas, menor pressão); <b>capilares</b> fazem trocas com os tecidos.</p>
<p><b>Circulação</b>: <b>pequena/pulmonar</b> (ventrículo direito → artéria pulmonar → pulmões → veias pulmonares → átrio esquerdo) e <b>grande/sistêmica</b> (ventrículo esquerdo → aorta → corpo → veias cavas → átrio direito). Circulação fechada, dupla e completa.</p>
<p><b>Pulso</b>: onda de pressão nas artérias (radial, carotídea, femoral). Normal em adulto: 60 a 100 bpm.</p>`,
['Artéria pulmonar leva sangue VENOSO; veias pulmonares levam sangue ARTERIAL.', 'Hemorragia arterial: sangue vermelho-vivo, em jatos; venosa: escuro e contínuo.'],
['<b>A</b>rtéria = <b>A</b>fasta do coração. <b>V</b>eia = <b>V</b>olta ao coração.']);

T(s, 'bi8', 'Sistema geniturinário', '3.10',
`<p><b>Urinário</b>: rins → ureteres → bexiga → uretra. Os <b>rins</b> filtram o sangue nos <b>néfrons</b> (glomérulo e cápsula de Bowman: filtração; túbulos: reabsorção e secreção), eliminando ureia e regulando água, sais e pH. O hormônio <b>ADH</b> (antidiurético) aumenta a reabsorção de água; o álcool inibe o ADH.</p>
<p><b>Genital masculino</b>: testículos (espermatozoides e testosterona), epidídimo (maturação), ductos deferentes, glândulas (vesículas seminais, próstata, bulbouretrais), uretra e pênis.</p>
<p><b>Genital feminino</b>: ovários (óvulos, estrogênio e progesterona), tubas uterinas (local da fecundação), útero (endométrio, onde ocorre a nidação), vagina e vulva. Ciclo menstrual de ~28 dias, com ovulação por volta do 14º dia, regulado por FSH e LH.</p>`,
['A fecundação ocorre normalmente na tuba uterina.', 'O néfron é a unidade funcional do rim.'],
['Caminho da urina: "<b>R</b>io <b>U</b>sa <b>B</b>arco <b>U</b>rgente" — Rim, Ureter, Bexiga, Uretra.']);

T(s, 'bi9', 'Sistema digestório', '3.11',
`<p>Tubo digestório: boca → faringe → esôfago → estômago → intestino delgado (duodeno, jejuno, íleo) → intestino grosso (ceco, cólons, reto) → ânus. Glândulas anexas: salivares, <b>fígado</b> (produz bile) e <b>pâncreas</b> (suco pancreático e insulina).</p>
<ul><li><b>Boca</b>: mastigação e <b>amilase salivar</b> (ptialina), que inicia a digestão do amido.</li>
<li><b>Estômago</b>: suco gástrico com HCl e <b>pepsina</b> (proteínas); pH ácido.</li>
<li><b>Duodeno</b>: bile (emulsiona gorduras; armazenada na vesícula) e suco pancreático (tripsina, lipase, amilase).</li>
<li><b>Intestino delgado</b>: principal local de <b>absorção</b> (vilosidades e microvilosidades).</li>
<li><b>Intestino grosso</b>: absorção de água e formação das fezes.</li></ul>
<p><b>Peristaltismo</b>: contrações involuntárias da musculatura lisa que empurram o alimento.</p>`,
['A bile não tem enzimas: apenas emulsiona gorduras.', 'O fígado é a maior glândula do corpo.'],
['Proteína começa no <b>E</b>stômago (pepsina); amido começa na <b>B</b>oca; gordura no <b>D</b>uodeno.']);

T(s, 'bi10', 'Sistema nervoso', '3.12',
`<p>Função: receber estímulos, integrar informações e coordenar respostas. Unidade: <b>neurônio</b> (dendritos, corpo celular, axônio), comunicação por <b>sinapses</b> (neurotransmissores).</p>
<p><b>Sistema nervoso central (SNC)</b>: encéfalo (cérebro, cerebelo, tronco encefálico: mesencéfalo, ponte e <b>bulbo</b>) e medula espinal. Protegido por ossos e pelas <b>meninges</b>: <b>dura-máter</b> (externa), <b>aracnoide</b> (média) e <b>pia-máter</b> (interna); entre aracnoide e pia, o líquor.</p>
<ul><li><b>Cérebro</b>: funções superiores, consciência, movimentos voluntários.</li>
<li><b>Cerebelo</b>: equilíbrio e coordenação motora.</li>
<li><b>Bulbo</b>: controle da respiração e dos batimentos cardíacos.</li></ul>
<p><b>Sistema nervoso periférico (SNP)</b>: nervos (12 pares cranianos e 31 pares espinais) e gânglios. Divide-se em <b>somático</b> (voluntário, músculos esqueléticos) e <b>visceral/autônomo</b> (involuntário): <b>simpático</b> (luta ou fuga: acelera o coração, dilata pupilas e brônquios) e <b>parassimpático</b> (repouso e digestão).</p>`,
['Ato reflexo envolve a medula, sem passar pelo cérebro inicialmente.', 'Meningite é a inflamação das meninges.'],
['Meninges de fora para dentro: "<b>DAP</b>" — Dura, Aracnoide, Pia.']);

T(s, 'bi11', 'Tecidos animais', '4',
`<ul><li><b>Epitelial</b>: células justapostas, pouca substância intercelular, <b>avascular</b>. Revestimento (pele, mucosas) e glandular (exócrinas, endócrinas).</li>
<li><b>Conjuntivo</b>: muita substância intercelular; inclui conjuntivo propriamente dito, <b>adiposo</b>, <b>cartilaginoso</b> (avascular), <b>ósseo</b> e <b>sanguíneo</b>.</li>
<li><b>Muscular</b>: células contráteis (estriado esquelético, estriado cardíaco e liso).</li>
<li><b>Nervoso</b>: neurônios e células da glia (sustentação e nutrição).</li></ul>`,
['Sangue é considerado tecido conjuntivo.', 'Cartilagem não tem vasos: cicatriza lentamente.'],
['4 tecidos: "<b>E</b>u <b>C</b>orro <b>M</b>uito <b>N</b>ervoso" — Epitelial, Conjuntivo, Muscular, Nervoso.']);

T(s, 'bi12', 'Evolução dos seres vivos', '5',
`<p><b>Lamarck</b>: lei do uso e desuso e herança dos caracteres adquiridos (a girafa esticaria o pescoço e transmitiria isso). Hoje é refutada nesse aspecto.</p>
<p><b>Darwin e Wallace</b>: <b>seleção natural</b> — há variação entre indivíduos; os mais aptos ao ambiente sobrevivem e se reproduzem mais, transmitindo suas características. O ambiente <b>seleciona</b>, não provoca as variações.</p>
<p><b>Teoria sintética (neodarwinismo)</b>: soma seleção natural com genética: <b>mutação</b> e <b>recombinação gênica</b> geram variabilidade; seleção natural, deriva genética e migração alteram as frequências gênicas.</p>
<p>Evidências: fósseis, órgãos <b>homólogos</b> (mesma origem embrionária, ex.: braço humano e asa de morcego — divergência) e <b>análogos</b> (mesma função, origens diferentes, ex.: asa de inseto e de ave — convergência), órgãos vestigiais, semelhanças moleculares. Exemplo atual: resistência de bactérias a antibióticos.</p>`,
['O antibiótico não cria a resistência: seleciona bactérias que já eram resistentes.', 'Homólogos = mesma origem; análogos = mesma função.'],
['<b>H</b>omólogos = <b>H</b>erança comum. <b>A</b>nálogos = <b>A</b>penas a função.']);

T(s, 'bi13', 'Reino vegetal', '6, 6.1, 6.2',
`<p><b>Funções vitais</b>: <b>fotossíntese</b> (6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂, nos cloroplastos), respiração (dia e noite), transpiração (pelos estômatos) e transporte de seivas: <b>xilema</b> leva seiva bruta (água e sais) das raízes para as folhas; <b>floema</b> leva seiva elaborada (açúcares) das folhas para o resto da planta.</p>
<ul><li><b>Briófitas</b> (musgos): <b>avasculares</b>, pequenas, dependem de água para a reprodução; fase dominante: gametófito.</li>
<li><b>Pteridófitas</b> (samambaias, avencas): primeiras <b>vasculares</b>, sem sementes; esporos em soros.</li>
<li><b>Gimnospermas</b> (pinheiros, araucária): vasculares, com <b>sementes nuas</b> (sem fruto), estróbilos/pinhas.</li>
<li><b>Angiospermas</b>: vasculares, com <b>flores e frutos</b> que protegem as sementes; o grupo mais diverso (mono e dicotiledôneas).</li></ul>`,
['Fruto é exclusivo das angiospermas.', 'O pinhão da araucária é semente, não fruto.'],
['Evolução: <b>B</b>rio → <b>P</b>teri → <b>G</b>imno → <b>A</b>ngio = "Bom Para Gente Animada": vasos → sementes → frutos.']);

T(s, 'bi14', 'Reino animal: invertebrados e cordados', '7, 7.1 a 7.10',
`<ul><li><b>Poríferos</b> (esponjas): sem tecidos verdadeiros, corpo com poros, aquáticos, filtradores.</li>
<li><b>Cnidários</b> (águas-vivas, corais, anêmonas): <b>cnidócitos</b> (células urticantes), formas pólipo e medusa. Queimaduras de água-viva: lavar com água do mar ou vinagre, nunca água doce.</li>
<li><b>Platelmintos</b> (vermes achatados): planárias, tênias, esquistossomo.</li>
<li><b>Nematelmintos</b> (vermes cilíndricos): lombriga (<i>Ascaris</i>), ancilóstomo; tubo digestório completo.</li>
<li><b>Anelídeos</b> (segmentados): minhoca, sanguessuga; circulação fechada.</li>
<li><b>Moluscos</b> (corpo mole, muitos com concha): caramujos, polvos, mexilhões.</li>
<li><b>Artrópodes</b> (maior filo; exoesqueleto de quitina, patas articuladas): insetos (6 patas), aracnídeos (8 patas: aranhas, escorpiões), crustáceos, quilópodes (centopeias), diplópodes (piolhos-de-cobra).</li>
<li><b>Equinodermos</b> (estrelas e ouriços-do-mar): exclusivamente marinhos, sistema ambulacrário.</li>
<li><b>Cordados</b>: notocorda, tubo nervoso dorsal, fendas faringianas e cauda pós-anal (ao menos no embrião). Vertebrados: peixes, anfíbios, répteis, aves e mamíferos. Aves e mamíferos são <b>endotérmicos</b>.</li></ul>`,
['Escorpião é aracnídeo, não inseto.', 'Equinodermos e cordados são deuterostômios.'],
['Patas: inseto 6, aracnídeo 8, crustáceo 10 (decápodes).']);

T(s, 'bi15', 'Saúde: viroses e infecções bacterianas', '8, 8.1, 8.2',
`<p><b>Saúde</b> (OMS): completo bem-estar físico, mental e social, e não apenas ausência de doença. Saneamento básico (água tratada, esgoto, coleta de lixo, drenagem) é a medida mais eficaz de prevenção.</p>
<p><b>Viroses</b>:</p>
<ul><li><b>AIDS</b> (HIV): sexual, sangue, vertical; prevenção: preservativo, PrEP/PEP, seringas descartáveis.</li>
<li><b>Dengue</b>: mosquito <i>Aedes aegypti</i>; eliminar água parada.</li>
<li><b>Poliomielite</b>: fecal-oral; vacina (VIP/VOP).</li>
<li><b>Raiva</b>: mordida/arranhão de mamíferos infectados; vacinar cães e gatos, soro e vacina pós-exposição.</li>
<li><b>Sarampo</b>: gotículas respiratórias, altamente contagioso; vacina tríplice viral.</li></ul>
<p><b>Bacterioses</b>:</p>
<ul><li><b>Tuberculose</b> (<i>Mycobacterium tuberculosis</i>): via aérea; vacina BCG.</li>
<li><b>Sífilis</b> (<i>Treponema pallidum</i>): sexual e congênita; preservativo, tratamento com penicilina.</li>
<li><b>Meningite meningocócica</b>: gotículas; vacina meningocócica.</li>
<li><b>Cólera</b> (<i>Vibrio cholerae</i>): água e alimentos contaminados; saneamento.</li>
<li><b>Tétano</b> (<i>Clostridium tetani</i>): ferimentos contaminados com esporos; vacina (dT) e soro.</li>
<li><b>Leptospirose</b>: urina de rato em enchentes; evitar contato com água de enchente, botas e luvas — risco relevante para bombeiros.</li></ul>`,
['Antibióticos não tratam viroses.', 'Tétano não é transmitido de pessoa para pessoa.'],
['Enchente = Leptospirose (rato). Água parada = Dengue (Aedes).']);

T(s, 'bi16', 'Protozoonoses e verminoses', '8.2',
`<p><b>Protozoonoses</b>:</p>
<ul><li><b>Amebíase</b> (<i>Entamoeba histolytica</i>): ingestão de cistos em água/alimentos contaminados; saneamento e higiene.</li>
<li><b>Malária</b> (<i>Plasmodium</i>): picada da fêmea do mosquito <b>Anopheles</b> (mosquito-prego); febre intermitente; controle do vetor, mosquiteiros.</li>
<li><b>Doença de Chagas</b> (<i>Trypanosoma cruzi</i>): fezes do <b>barbeiro</b> (triatomíneo) depositadas na pele ao picar; também via oral (açaí, caldo de cana contaminados) e transfusão. Afeta o coração. Prevenção: casas de alvenaria, controle do barbeiro.</li></ul>
<p><b>Verminoses</b>:</p>
<ul><li><b>Ascaridíase</b> (lombriga): ingestão de ovos; higiene e saneamento.</li>
<li><b>Teníase</b> (<i>Taenia solium</i>/porco, <i>T. saginata</i>/boi): ingestão de carne crua com <b>cisticercos</b>. Cozinhar bem a carne.</li>
<li><b>Cisticercose</b>: ingestão de <b>ovos</b> da <i>Taenia solium</i> (água e verduras contaminadas); larvas podem alojar-se no cérebro (neurocisticercose).</li>
<li><b>Esquistossomose</b> (<i>Schistosoma mansoni</i>): larvas (cercárias) penetram a pele em água doce com o caramujo <b>Biomphalaria</b>; "barriga d'água". Saneamento e evitar "lagoas de coceira".</li>
<li><b>Ancilostomose</b> ("amarelão"): larvas penetram a pele (andar descalço); causa anemia. Usar calçados.</li></ul>`,
['Teníase = come carne com cisticerco. Cisticercose = ingere ovo da tênia.', 'Esquistossomose e ancilostomose: penetração ativa pela pele.'],
['Pé descalço = amarelão. Lagoa com caramujo = esquistossomose.']);

T(s, 'bi17', 'Defesas do organismo: imunidade ativa e passiva', '8.3',
`<p><b>Imunidade inata</b>: barreiras (pele, mucosas), fagócitos, inflamação, febre. <b>Adaptativa</b>: linfócitos B (produzem <b>anticorpos</b>) e T; gera memória imunológica.</p>
<ul><li><b>Imunidade ativa</b>: o próprio organismo produz anticorpos após contato com o <b>antígeno</b>. É <b>lenta</b> para começar, mas <b>duradoura</b> (memória). Natural (ao pegar a doença) ou artificial (<b>vacina</b>: antígenos atenuados, inativados ou fragmentos).</li>
<li><b>Imunidade passiva</b>: o organismo recebe <b>anticorpos prontos</b>. É <b>imediata</b>, mas <b>temporária</b> (sem memória). Natural (placenta, leite materno) ou artificial (<b>soro</b>: antiofídico, antitetânico, antirrábico).</li></ul>`,
['Vacina = prevenção (ativa). Soro = tratamento de urgência (passiva).', 'Soro antiofídico é específico para o gênero da serpente.'],
['<b>V</b>acina = <b>V</b>ocê produz. <b>S</b>oro = <b>S</b>ervido pronto.']);

T(s, 'bi18', 'Ecologia: relações tróficas e biomas', '9, 9.1, 9.2',
`<p><b>Cadeia alimentar</b>: produtores (autótrofos) → consumidores primários (herbívoros) → secundários → terciários; <b>decompositores</b> (bactérias e fungos) reciclam a matéria. <b>Teia alimentar</b>: cadeias interligadas. A energia flui em sentido único e diminui a cada nível (~10% passa adiante); a matéria é reciclada.</p>
<p>Pirâmides ecológicas: de energia (nunca invertida), de biomassa e de números (podem ser invertidas). <b>Magnificação trófica</b>: substâncias não biodegradáveis (mercúrio, DDT) acumulam-se mais nos níveis tróficos superiores.</p>
<p><b>Biomas brasileiros</b>: <b>Amazônia</b> (maior biodiversidade, floresta úmida), <b>Mata Atlântica</b> (o mais devastado; presente em Alagoas), <b>Cerrado</b> ("berço das águas", vegetação adaptada ao fogo), <b>Caatinga</b> (exclusivamente brasileiro, semiárido, plantas xerófitas; também em Alagoas), <b>Pantanal</b> (maior planície alagável) e <b>Pampa</b> (campos do Sul).</p>`,
['A energia não se recicla; a matéria, sim.', 'A Caatinga é o único bioma exclusivamente brasileiro.'],
['Energia: só <b>desce</b> a pirâmide e se perde como calor.']);

T(s, 'bi19', 'Ciclos biogeoquímicos e conservação da natureza', '9.3, 9.4',
`<ul><li><b>Carbono</b>: fotossíntese retira CO₂; respiração, decomposição e <b>queima de combustíveis fósseis e florestas</b> devolvem. Desequilíbrio intensifica o efeito estufa.</li>
<li><b>Água</b>: evaporação, transpiração, condensação, precipitação, infiltração.</li>
<li><b>Nitrogênio</b>: o N₂ atmosférico é fixado por bactérias (<i>Rhizobium</i>, em leguminosas) e cianobactérias; nitrificação (amônia → nitrito → nitrato) e desnitrificação (devolve N₂).</li>
<li><b>Oxigênio</b>: ligado à fotossíntese e à respiração.</li></ul>
<p><b>Ação antrópica e conservação</b>: desmatamento, queimadas, poluição do ar (chuva ácida, smog), da água (eutrofização por esgoto e fertilizantes) e do solo, <b>biocidas</b> (agrotóxicos que causam magnificação trófica), introdução de espécies exóticas, tráfico de animais. Espécies ameaçadas no Brasil: mico-leão-dourado, arara-azul, onça-pintada, peixe-boi-marinho (presente no litoral de Alagoas), ararinha-azul.</p>
<p><b>Preservação</b> = proteção integral, sem uso direto. <b>Conservação</b> = uso sustentável dos recursos.</p>`,
['Eutrofização: excesso de nutrientes → proliferação de algas → falta de O₂ → morte de peixes.', 'Unidades de conservação: proteção integral x uso sustentável (Lei 9.985/2000, SNUC).'],
['Preservar = intocado. Conservar = usar com responsabilidade.']);
}

{
const s = sub({ id: 'mc', nome: 'Mecânica Geral', prova: 'P2', sim: 13, cor: '#ffd166', icon: 'gear' });

T(s, 'mc1', 'Motor de combustão interna: conceito e ciclo de 4 tempos', '1, 1.1, 1.2',
`<p><b>Motor de combustão interna</b> transforma a energia química do combustível em energia mecânica (térmica → movimento), com a queima ocorrendo <b>dentro</b> do cilindro. Componentes: bloco, cilindros, pistões (êmbolos), bielas, <b>virabrequim</b> (árvore de manivelas: converte movimento alternativo em rotativo), cabeçote, válvulas de admissão e escape, <b>comando de válvulas</b> (eixo de cames) e cárter.</p>
<p><b>Ciclo de 4 tempos</b> (o virabrequim dá <b>2 voltas</b> por ciclo):</p>
<ol><li><b>Admissão</b>: pistão desce, válvula de admissão aberta, entra mistura ar-combustível (Otto) ou só ar (Diesel).</li>
<li><b>Compressão</b>: válvulas fechadas, pistão sobe e comprime.</li>
<li><b>Combustão/expansão (tempo motor)</b>: a queima empurra o pistão para baixo — único tempo que gera trabalho.</li>
<li><b>Escape/exaustão</b>: válvula de escape aberta, pistão sobe e expulsa os gases.</li></ol>
<p>PMS (ponto morto superior) e PMI (ponto morto inferior) são os limites do curso do pistão. <b>Cilindrada</b> = volume deslocado pelos pistões.</p>`,
['Só o 3º tempo produz trabalho útil; os outros consomem energia (volante do motor ajuda a manter o giro).', 'O comando de válvulas gira na metade da rotação do virabrequim.'],
['"<b>A</b>spira, <b>C</b>omprime, <b>E</b>xplode, <b>E</b>xpulsa" (ACEE).']);

T(s, 'mc2', 'Tipos de motores: ciclo Otto e ciclo Diesel', '1.3, 1.3.1, 1.3.2',
`<table class="tb"><tr><th></th><th>Otto</th><th>Diesel</th></tr>
<tr><td>Combustível</td><td>Gasolina, etanol, GNV</td><td>Óleo diesel</td></tr>
<tr><td>Ignição</td><td><b>Por centelha</b> (vela de ignição)</td><td><b>Por compressão</b> (autoignição)</td></tr>
<tr><td>Admissão</td><td>Mistura ar + combustível</td><td>Somente ar; combustível injetado no fim da compressão</td></tr>
<tr><td>Taxa de compressão</td><td>Menor (~8:1 a 14:1)</td><td>Maior (~15:1 a 22:1)</td></tr>
<tr><td>Uso típico</td><td>Carros leves, motos</td><td>Caminhões, viaturas de combate a incêndio, geradores</td></tr></table>
<p>O motor diesel tem maior torque e rendimento térmico, é mais robusto e pesado. Usa <b>velas aquecedoras</b> (para partida a frio), não velas de ignição. Motores <b>flex</b> são Otto e funcionam com gasolina e etanol em qualquer proporção.</p>`,
['Diesel: sem vela de ignição, sem centelha.', 'A alta compressão aquece o ar acima da temperatura de autoignição do diesel.'],
['<b>O</b>tto = faísca (<b>O</b>lha a vela). <b>D</b>iesel = <b>D</b>ureza da compressão.']);

T(s, 'mc3', 'Sistema de transmissão', '2, 2.1, 2.2',
`<p><b>Função</b>: transmitir o movimento (torque) do motor às rodas, permitindo variar a relação de velocidade e força, inverter o sentido (marcha à ré) e desacoplar o motor (ponto morto).</p>
<p><b>Componentes</b>:</p>
<ul><li><b>Embreagem</b>: acopla e desacopla o motor da caixa de câmbio (platô, disco e volante; acionada pelo pedal).</li>
<li><b>Caixa de câmbio</b> (manual ou automática): engrenagens que alteram a relação de transmissão. Marchas baixas: mais força, menos velocidade.</li>
<li><b>Árvore de transmissão / cardã</b> (tração traseira) com <b>juntas universais</b>; <b>semieixos</b> e <b>juntas homocinéticas</b> (tração dianteira).</li>
<li><b>Diferencial</b>: permite que as rodas do mesmo eixo girem em velocidades diferentes nas curvas (a roda externa percorre maior distância).</li></ul>`,
['Sem o diferencial, os pneus "arrastariam" nas curvas.', 'Junta homocinética mantém a velocidade constante mesmo com o ângulo da roda esterçada.'],
['Embreagem = liga/desliga. Câmbio = força x velocidade. Diferencial = curvas.']);

T(s, 'mc4', 'Sistema de freios', '3, 3.1, 3.2, 3.3',
`<p><b>Função</b>: reduzir a velocidade ou parar o veículo, e mantê-lo parado. Converte energia cinética em <b>calor</b> por <b>atrito</b>.</p>
<p><b>Princípio físico</b>: o freio <b>hidráulico</b> funciona pelo <b>princípio de Pascal</b> — a pressão aplicada no pedal (cilindro-mestre) transmite-se integralmente pelo fluido aos cilindros das rodas, multiplicando a força. O <b>servofreio</b> (hidrovácuo) ajuda o motorista usando o vácuo do motor.</p>
<p><b>Tipos</b>:</p>
<ul><li><b>A disco</b>: pinça com pastilhas comprime um disco; melhor dissipação de calor; comuns nas rodas dianteiras.</li>
<li><b>A tambor</b>: sapatas com lonas expandem-se contra o tambor; comuns nas traseiras.</li>
<li><b>Freio de estacionamento</b> (mão): geralmente mecânico, por cabos.</li>
<li><b>Freio a ar (pneumático)</b>: em veículos pesados e caminhões de bombeiro.</li>
<li><b>ABS</b>: impede o travamento das rodas, mantendo a dirigibilidade.</li></ul>
<p>Fluido de freio é higroscópico (absorve água); o superaquecimento pode causar perda de eficiência (<i>fading</i>) e bolhas de vapor.</p>`,
['Freio hidráulico = Pascal; o ato de frear = atrito transformando energia cinética em térmica.', 'Freio motor: usar marchas reduzidas em descidas longas evita superaquecer os freios.'],
['Freio: <b>P</b>edal → <b>P</b>ascal → <b>P</b>astilha.']);

T(s, 'mc5', 'Sistema de suspensão', '4, 4.1, 4.2',
`<p><b>Função</b>: absorver as irregularidades do terreno, manter os pneus em contato com o solo (aderência e estabilidade), dar conforto e sustentar o peso do veículo.</p>
<p><b>Componentes</b>:</p>
<ul><li><b>Molas</b> (helicoidais, feixes de molas/"molas de lâmina" em veículos pesados, barras de torção, bolsas de ar): absorvem os impactos e sustentam o peso.</li>
<li><b>Amortecedores</b>: controlam (amortecem) as oscilações das molas, evitando que o veículo fique "balançando".</li>
<li><b>Bandejas/braços de controle</b>, <b>pivôs</b>, <b>buchas</b> e <b>bieletas</b>.</li>
<li><b>Barra estabilizadora</b>: reduz a inclinação da carroceria nas curvas (rolagem).</li></ul>
<p>Tipos: suspensão independente (cada roda trabalha separadamente, ex.: McPherson) e eixo rígido (comum em caminhões).</p>`,
['A mola absorve; o amortecedor controla a oscilação da mola.', 'Amortecedor gasto aumenta a distância de frenagem e reduz a estabilidade.'],
['Mola = <b>segura</b> o tranco. Amortecedor = <b>acalma</b> o balanço.']);

T(s, 'mc6', 'Sistema elétrico', '5, 5.1, 5.2',
`<p><b>Função</b>: gerar, armazenar e distribuir energia elétrica para a partida, a ignição (Otto), a iluminação, a sinalização e os acessórios.</p>
<p><b>Componentes</b>:</p>
<ul><li><b>Bateria</b>: armazena energia na forma química (chumbo-ácido, 12 V em carros; 24 V em muitos veículos pesados); fornece corrente para a partida.</li>
<li><b>Motor de partida</b> (arranque): motor elétrico que gira o volante do motor até que ele funcione sozinho.</li>
<li><b>Alternador</b>: gera corrente com o motor em funcionamento e recarrega a bateria (com regulador de tensão e retificador, pois gera corrente alternada).</li>
<li><b>Sistema de ignição</b> (Otto): bobina (eleva a tensão para milhares de volts), distribuidor ou módulo eletrônico e <b>velas</b>.</li>
<li>Chicote, <b>fusíveis</b> e relés (proteção e comando), faróis, lanternas, sirene e giroflex.</li></ul>`,
['O alternador, não a bateria, alimenta o sistema com o motor ligado.', 'Bateria chumbo-ácido libera hidrogênio na recarga: risco de explosão perto de faíscas.'],
['Bateria <b>dá</b> a partida; alternador <b>devolve</b> a carga.']);

T(s, 'mc7', 'Sistema de arrefecimento', '6, 6.1, 6.2',
`<p><b>Função</b>: manter o motor na <b>temperatura ideal de funcionamento</b> (~85 °C a 95 °C), retirando o excesso de calor da combustão e evitando superaquecimento e desgaste, mas também permitindo o aquecimento rápido após a partida.</p>
<p><b>Componentes</b> (arrefecimento a líquido):</p>
<ul><li><b>Radiador</b>: troca calor do líquido com o ar.</li>
<li><b>Bomba d'água</b>: faz o líquido circular.</li>
<li><b>Válvula termostática</b>: fica fechada com o motor frio (aquecimento rápido) e abre quando atinge a temperatura de trabalho, liberando o fluxo para o radiador.</li>
<li><b>Ventoinha/ventilador</b>: força o ar pelo radiador em baixas velocidades.</li>
<li><b>Reservatório de expansão</b>, mangueiras, tampa pressurizada (eleva o ponto de ebulição).</li>
<li><b>Líquido de arrefecimento</b>: água + aditivo (etilenoglicol), que eleva o ponto de ebulição, baixa o de congelamento e evita corrosão.</li></ul>
<p>Motos e motores pequenos podem usar arrefecimento <b>a ar</b> (aletas no cilindro).</p>`,
['Nunca abra o reservatório com o motor quente (líquido pressurizado e fervente).', 'Termostática travada fechada = superaquecimento; travada aberta = motor demora a aquecer.'],
['Termostática = "porteira" que só abre quando o motor esquenta.']);

T(s, 'mc8', 'Sistema de alimentação', '7, 7.1, 7.2',
`<p><b>Função</b>: armazenar, filtrar e fornecer <b>combustível e ar</b> ao motor, na quantidade e proporção corretas para cada regime de funcionamento.</p>
<p><b>Componentes</b>:</p>
<ul><li><b>Tanque</b> de combustível, <b>bomba de combustível</b> (elétrica, no tanque), <b>filtro de combustível</b> e linhas.</li>
<li><b>Filtro de ar</b>: impede a entrada de impurezas.</li>
<li>Otto antigo: <b>carburador</b> (mistura por efeito Venturi). Otto moderno: <b>injeção eletrônica</b> (bicos injetores comandados pela central/ECU, a partir de sensores como sonda lambda, temperatura e rotação), com <b>corpo de borboleta</b> (acelerador).</li>
<li>Diesel: <b>bomba injetora</b> de alta pressão e <b>bicos injetores</b> que pulverizam o combustível diretamente no cilindro; sistemas modernos usam <i>common rail</i>. <b>Turbocompressor</b>: usa os gases de escape para comprimir o ar de admissão, aumentando a potência.</li></ul>`,
['Filtro de ar entupido: mistura rica, mais consumo e fumaça escura.', 'Ar no sistema diesel ("bolha") impede o funcionamento: é preciso sangrar o sistema.'],
['Alimentação = <b>ar + combustível na dose certa</b>.']);
}
