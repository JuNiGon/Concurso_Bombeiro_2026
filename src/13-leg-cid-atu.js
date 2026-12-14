{
const s = sub({ id: 'lg', nome: 'Legislação Pertinente ao CBMAL', prova: 'P1', sim: 8, cor: '#e63946', icon: 'scale',
  aviso: 'Legislação estadual é cobrada "na letra da lei". Use estes resumos como mapa e confirme os detalhes (prazos, números de artigos) no texto oficial atualizado de cada norma.' });

T(s, 'lg1', 'Estatuto (Lei 5.346/1992): hierarquia, disciplina e conceitos', '1',
`<p>A Lei Estadual nº 5.346/1992 é o <b>Estatuto dos Policiais Militares de Alagoas</b>, aplicado também aos bombeiros militares do CBM/AL. Segue o modelo do Estatuto dos Militares federal (Lei 6.880/1980).</p>
<p><b>Hierarquia e disciplina são a base institucional</b> da corporação. <b>Hierarquia</b> é a ordenação da autoridade em níveis diferentes, por postos (oficiais) e graduações (praças); dentro do mesmo posto ou graduação, a ordenação se faz pela <b>antiguidade</b>. <b>Disciplina</b> é a rigorosa observância e o acatamento integral das leis, regulamentos, normas e disposições, traduzidos no perfeito cumprimento do dever.</p>
<ul><li><b>Posto</b>: grau hierárquico do <b>oficial</b>. <b>Graduação</b>: grau hierárquico da <b>praça</b> (art. 6º, IV e V).</li>
<li><b>Precedência</b>: aplica-se tanto a oficiais quanto a praças (art. 6º, VI).</li>
<li><b>Círculos hierárquicos</b>: âmbitos de convivência entre militares da mesma categoria: oficiais superiores, intermediários e subalternos; praças: subtenentes e sargentos; cabos e soldados. Praças especiais (aspirante a oficial, alunos) têm situação própria.</li>
<li>A autoridade e a responsabilidade <b>crescem com o grau hierárquico</b> (art. 9º, § 2º).</li>
<li>O exercício de cargo ou função não especificado na legislação da corporação é considerado de <b>natureza civil</b> (art. 19).</li></ul>`,
['Posto = oficial; graduação = praça. Item que troca isso está errado.', 'Antiguidade decide a hierarquia entre militares de mesmo posto/graduação.', 'O respeito à hierarquia é devido também na inatividade e fora do serviço.', 'Funções de natureza militar estão no art. 18, § 1º, com conceito amplo.'],
['<b>P</b>osto = <b>P</b>atente (oficial). <b>G</b>raduação = <b>G</b>alões das praças.']);

T(s, 'lg2', 'Estatuto: deveres, direitos e situações do militar', '1',
`<p><b>Valor militar e ética</b>: patriotismo, civismo, culto às tradições, fé na missão, amor à profissão, espírito de corpo e aprimoramento técnico-profissional. A ética exige amor à verdade, honestidade, lealdade, probidade, disciplina e respeito à dignidade humana.</p>
<p><b>Violação dos deveres</b>: constitui crime, contravenção ou transgressão disciplinar. A violação é <b>tanto mais grave quanto mais elevado o grau hierárquico</b> de quem a comete (art. 33, § 1º).</p>
<p><b>Situações</b>: militar da <b>ativa</b> e da <b>inatividade</b> (reserva remunerada e reformados). <b>Agregação</b>: o militar da ativa deixa de ocupar vaga na escala hierárquica de seu quadro, nela permanecendo sem número (ex.: cargo civil temporário, licença prolongada).</p>
<p><b>Exclusão do serviço ativo</b>: transferência para a reserva, reforma, demissão, perda do posto e da patente, licenciamento, exclusão a bem da disciplina, deserção, falecimento e extravio.</p>
<p><b>Licenciamento</b>: aplica-se <b>somente às praças</b> e pode ser <b>a pedido</b> ou <b>ex officio</b> (art. 65).</p>`,
['Licenciamento é instituto de praças, nunca de oficiais.', 'Reforma e reserva são formas de inatividade; agregação não tira o militar da ativa.', 'Maior grau hierárquico = maior gravidade da mesma falta.'],
['Exclusão: "RE-RE-DE-PE-LI-EX-DE-FA-EX" (reserva, reforma, demissão, perda, licenciamento, exclusão, deserção, falecimento, extravio).']);

T(s, 'lg3', 'Regulamento Disciplinar (Decreto 37.042/1996)', '2',
`<p>O Decreto nº 37.042/1996 é o <b>Regulamento Disciplinar da PM de Alagoas</b> (aplicável ao CBM/AL). Sua finalidade (art. 1º) é <b>definir, especificar e classificar as transgressões disciplinares</b>, estabelecer normas sobre amplitude e aplicação das punições, classificar o comportamento das praças e regular os recursos.</p>
<ul><li><b>Hierarquia e disciplina</b> são a base institucional e devem ser mantidas pelos militares <b>na ativa e na inatividade</b> (art. 5º).</li>
<li>A obediência ao superior é devida <b>também fora do serviço</b> (art. 6º, § 4º).</li>
<li>Estão sujeitos ao regulamento os militares <b>da ativa e da inatividade</b> (art. 9º). O inativo que, na vida civil, ofende a hierarquia, a disciplina ou o decoro também responde (art. 10).</li>
<li>A <b>competência</b> para aplicar punições decorre do <b>cargo</b> ocupado, e não do posto; ao Governador cabe a competência sobre o Comandante-Geral (art. 11).</li></ul>
<p>No modelo adotado pelos regulamentos estaduais: transgressões classificadas em <b>leves, médias e graves</b>; punições em escala crescente (<b>advertência, repreensão, detenção, prisão</b>, e licenciamento ou exclusão a bem da disciplina); comportamento das praças em <b>excepcional, ótimo, bom, insuficiente e mau</b>; recursos de <b>pedido de reconsideração</b>, <b>queixa</b> e <b>representação</b>. Confira os prazos e limites no texto do decreto.</p>`,
['O regulamento alcança inativos.', 'Competência disciplinar é do cargo, não do posto.', 'Obediência hierárquica não se limita ao horário de serviço.'],
['Escala de punições: "A-RE-DE-PRI" (advertência, repreensão, detenção, prisão).']);

T(s, 'lg4', 'Lei 6.514/2004: acesso dos oficiais na hierarquia', '3',
`<p>A Lei nº 6.514/2004 dispõe sobre os critérios e condições do <b>acesso na hierarquia dos oficiais</b> da ativa da PM e do CBM de Alagoas, ou seja, sobre as <b>promoções de oficiais</b>.</p>
<p>A promoção é ato administrativo que visa ao preenchimento seletivo, gradual e sucessivo das vagas pertencentes aos postos superiores. Critérios usuais: <b>antiguidade</b>, <b>merecimento</b>, <b>bravura</b> e <b>post mortem</b>, além da promoção em ressarcimento de preterição. Os oficiais aptos integram <b>quadros de acesso</b> (por antiguidade e por merecimento), organizados por comissão de promoção de oficiais.</p>
<p>Requisitos típicos para ingresso em quadro de acesso: interstício mínimo no posto, aptidão física e de saúde, conceito profissional e moral, cursos exigidos e não estar submetido a impedimentos (como estar preso, respondendo a processo criminal, em licença para tratar de interesse particular).</p>`,
['A lei trata de OFICIAIS; a 6.544/2004 trata das praças (Soldados, Cabos, Sargentos e Subtenentes).', 'Promoção por bravura decorre de ato de coragem extraordinário.', 'Promoção post mortem reconhece o militar falecido em serviço.'],
['6.5<b>1</b>4 → "<b>1</b>º" a ser citada = Oficiais. 6.5<b>4</b>4 = Praças.']);

T(s, 'lg5', 'Lei 6.544/2004: acesso das praças na hierarquia', '4',
`<p>A Lei nº 6.544/2004 regula os critérios e as condições do <b>acesso na hierarquia dos Soldados, Cabos, Sargentos e Subtenentes</b> da ativa da PM e do CBM de Alagoas. É a lei que regerá a sua carreira de Soldado.</p>
<p>Elementos centrais: promoção de forma <b>seletiva, gradual e sucessiva</b>; critérios de <b>antiguidade</b> e <b>merecimento</b>, além de <b>bravura</b> e <b>post mortem</b>; <b>quadros de acesso</b> organizados por comissão de promoção de praças; requisitos como interstício mínimo na graduação, aptidão física, comportamento (as praças com comportamento insuficiente ou mau ficam impedidas) e conclusão de cursos (por exemplo, o curso de formação de cabos ou de sargentos).</p>
<p>A sequência de graduações é: Soldado → Cabo → 3º Sargento → 2º Sargento → 1º Sargento → Subtenente.</p>`,
['A lei vale para praças da ativa.', 'O comportamento militar da praça (classificado no regulamento disciplinar) influencia a promoção.', 'Confira na lei os interstícios de cada graduação.'],
['Praça sobe "S-C-3-2-1-ST": Soldado, Cabo, 3º, 2º, 1º Sargento, Subtenente.']);

T(s, 'lg6', 'Lei 14.751/2023: natureza, princípios e competências', '5',
`<p>É a <b>Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares</b>, de 12/12/2023 (vetos parcialmente derrubados em 2024).</p>
<ul><li><b>Art. 2º</b>: PMs e CBMs são instituições <b>militares permanentes, exclusivas e típicas de Estado</b>, <b>forças auxiliares e reserva do Exército</b>, organizadas com base na hierarquia e disciplina e comandadas por <b>oficial da ativa do último posto</b> do QOEM.</li>
<li>Ao CBM cabem defesa civil, prevenção e combate a incêndios, buscas, salvamento e resgate, perícia administrativa de incêndio e explosão e polícia judiciária militar.</li>
<li><b>Art. 3º</b>: princípios como hierarquia, disciplina, proteção dos direitos humanos, legalidade, impessoalidade, publicidade, eficiência, razoabilidade e proporcionalidade.</li>
<li><b>Art. 6º</b> (competências do CBM): executa <b>com prioridade</b> busca, salvamento e resgate e, <b>em caráter privativo</b>, prevenção, combate e perícia administrativa de incêndios; edita normas de segurança contra incêndio e pânico; fiscaliza produtos perigosos; atua na defesa civil; combate incêndio florestal; faz vistorias e licenciamento de edificações; exerce privativamente a polícia judiciária militar.</li>
<li><b>Art. 7º</b>: PMs e CBMs subordinam-se aos <b>Governadores</b>.</li>
<li>A perícia administrativa de incêndio ocorre após liberação do local pela perícia criminal.</li>
<li><b>Art. 35</b>: 2 de julho é o Dia Nacional do Bombeiro Militar; 21 de abril, das PMs.</li></ul>`,
['CBM: forças auxiliares e reserva do EXÉRCITO (não das Forças Armadas em geral).', 'Comandante-geral: nomeado pelo Governador entre oficiais da ativa do último posto do QOEM, com curso de comando e estado-maior.', 'Integra o Susp, o Sinpdec (defesa civil) e o Sisnama.'],
['"Busca e salvamento: com PRIORIDADE. Incêndio e polícia judiciária militar: PRIVATIVO."']);

T(s, 'lg7', 'Lei 14.751/2023: hierarquia, ingresso, garantias e vedações', '5',
`<p><b>Art. 12 — escala hierárquica</b>: oficiais superiores (coronel, tenente-coronel, major); intermediário (capitão); subalternos (1º e 2º tenente); praças especiais (aspirante a oficial, cadete, aluno-oficial); praças (subtenente, 1º, 2º e 3º sargentos, aluno-sargento, cabo, soldado e aluno-soldado).</p>
<p><b>Art. 14 — promoção</b>: seletiva, gradual e sucessiva, por antiguidade e merecimento, com critérios objetivos; admitidas promoção por bravura e post mortem.</p>
<p><b>Art. 13 — requisitos de ingresso</b>: ser brasileiro; quite com obrigações militares e eleitorais; gozo dos direitos políticos; aprovação em concurso; idoneidade moral; aptidão física e psicológica; exames de saúde e toxicológico; <b>nível superior</b> (com prazo de transição de até 6 anos, art. 39); proibição de tatuagens visíveis com apologia a violência, drogas, discriminação ou ideologias terroristas.</p>
<p><b>Art. 18 — garantias</b>: identidade militar com fé pública e porte de arma; prisão provisória em unidade militar; assistência jurídica, médica e psicológica; <b>estabilidade após 3 anos</b> de efetivo serviço; perda do posto e da patente só por decisão de tribunal; prisão só por ordem judicial escrita ou flagrante, salvo transgressões disciplinares.</p>
<p><b>Art. 19 — vedações</b>: participar de gerência de sociedade comercial (pode ser cotista/acionista) e divulgar imagem de pessoa sob custódia sem autorização judicial, entre outras.</p>`,
['Estabilidade: 3 anos de efetivo serviço.', 'Militar com menos de 10 anos que se candidata é afastado; com mais de 10, é agregado e, se eleito, vai para a reserva.', 'Os quadros de praças (QP) progridem até subtenente.'],
['Praças da base para o topo: aluno-soldado, soldado, cabo, aluno-sargento, 3º, 2º, 1º sargento, subtenente.']);
}

{
const s = sub({ id: 'cd', nome: 'Cidadania e Direitos Humanos', prova: 'P1', sim: 6, cor: '#f4b400', icon: 'users' });

T(s, 'cd1', 'Ética e moral', '1',
`<p><b>Moral</b> é o conjunto de normas, costumes e valores aceitos por um grupo em determinado tempo e lugar; é prática, concreta e varia conforme a cultura. <b>Ética</b> é a reflexão filosófica sobre a moral; busca fundamentos racionais e universais para a conduta ("ciência da moral").</p>
<p>A moral responde "o que devo fazer aqui?"; a ética pergunta "por que devo agir assim?". Valores morais podem mudar; a ética busca princípios mais estáveis.</p>
<p>Correntes: ética das virtudes (Aristóteles: justa medida, felicidade), deontológica (Kant: agir por dever, imperativo categórico — agir de modo que a máxima possa virar lei universal), utilitarista (Bentham, Mill: maior felicidade para o maior número).</p>`,
['Moral é normativa e cultural; ética é teórica e reflexiva.', 'Lei e moral não se confundem: algo pode ser legal e imoral.'],
['<b>M</b>oral = <b>M</b>odo de agir do grupo. <b>É</b>tica = <b>E</b>studo da moral.']);

T(s, 'cd2', 'Ética, princípios e valores', '2',
`<p><b>Valores</b> são qualidades que consideramos desejáveis (honestidade, justiça, solidariedade, coragem). <b>Princípios</b> são preceitos fundamentais que orientam a ação e derivam dos valores (ex.: dignidade da pessoa humana, legalidade).</p>
<p>Para o bombeiro militar, valores institucionais incluem hierarquia, disciplina, lealdade, coragem, honra, abnegação e espírito de corpo. A ética profissional exige agir com integridade mesmo quando ninguém está vendo.</p>`,
['Princípios orientam; regras determinam condutas específicas.', 'Valores podem entrar em conflito; a ética ajuda a ponderá-los.'],
['Valor = o que eu prezo. Princípio = a regra-mãe que esse valor gera.']);

T(s, 'cd3', 'Ética e democracia: exercício da cidadania', '3',
`<p><b>Cidadania</b> é o exercício de direitos e deveres civis, políticos e sociais. Segundo T. H. Marshall, desenvolveu-se em etapas: direitos civis (séc. XVIII), políticos (séc. XIX) e sociais (séc. XX).</p>
<p>A <b>democracia</b> pressupõe participação, pluralismo, respeito às minorias, liberdade de expressão e alternância de poder. A Constituição de 1988 ("Constituição Cidadã") tem a cidadania e a dignidade da pessoa humana como <b>fundamentos</b> da República (art. 1º).</p>
<p>Formas de participação: voto, plebiscito, referendo, iniciativa popular, conselhos de políticas públicas, controle social da administração.</p>`,
['Cidadania não se limita ao voto.', 'Fundamentos do art. 1º da CF: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, pluralismo político.'],
['Fundamentos da República: SO-CI-DI-VA-PLU.']);

T(s, 'cd4', 'Ética na função pública e no setor público', '4, 5',
`<p>O servidor público deve agir orientado pelo interesse público. Princípios da administração pública (CF, art. 37): <b>legalidade, impessoalidade, moralidade, publicidade e eficiência</b> (LIMPE).</p>
<ul><li><b>Legalidade</b>: o agente público só pode fazer o que a lei autoriza.</li>
<li><b>Impessoalidade</b>: atuar sem favorecimentos ou perseguições.</li>
<li><b>Moralidade</b>: probidade, boa-fé e honestidade.</li>
<li><b>Publicidade</b>: transparência dos atos.</li>
<li><b>Eficiência</b>: melhores resultados com os recursos disponíveis.</li></ul>
<p>Condutas antiéticas: usar o cargo para obter vantagem, receber presentes de quem tem interesse em decisão sua, divulgar informação sigilosa, nepotismo. A improbidade administrativa é punida pela Lei 8.429/1992.</p>`,
['A moralidade administrativa é princípio jurídico, não mera recomendação.', 'O militar estadual também é agente público.'],
['LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.']);

T(s, 'cd5', 'Teoria geral dos direitos humanos', '6, 6.1',
`<p><b>Conceito</b>: conjunto de direitos inerentes a toda pessoa pelo simples fato de ser humana, voltados à proteção da dignidade.</p>
<p><b>Terminologia</b>: "direitos humanos" (plano internacional), "direitos fundamentais" (positivados na Constituição), "direitos do homem" (de cunho jusnaturalista).</p>
<p><b>Características</b>: universalidade, inerência, indivisibilidade, interdependência, inalienabilidade, imprescritibilidade, irrenunciabilidade, historicidade, vedação do retrocesso. São <b>relativos</b> (podem ser ponderados), salvo exceções como a proibição da tortura e da escravidão.</p>
<p><b>Fundamentação</b>: jusnaturalista (direitos naturais), positivista (decorrem da lei), histórica e moral (dignidade humana como fundamento). <b>Estrutura normativa</b>: sistema global (ONU: Declaração Universal de 1948, Pactos de 1966) e sistemas regionais (interamericano: Convenção Americana/Pacto de San José, 1969).</p>
<p><b>Gerações/dimensões</b>: 1ª — liberdade (civis e políticos); 2ª — igualdade (sociais, econômicos e culturais); 3ª — fraternidade (meio ambiente, paz, desenvolvimento).</p>`,
['"Dimensões" é termo preferido, pois as gerações não se substituem: acumulam-se.', 'Tratados de direitos humanos aprovados com rito de emenda (3/5, dois turnos, nas duas Casas) têm status de emenda constitucional; os demais, supralegal.'],
['Lema da Revolução Francesa = gerações: Liberdade (1ª), Igualdade (2ª), Fraternidade (3ª).']);

T(s, 'cd6', 'Afirmação histórica dos direitos humanos', '7',
`<ul><li><b>Magna Carta</b> (Inglaterra, 1215): limites ao poder do rei.</li>
<li><b>Bill of Rights</b> (Inglaterra, 1689): supremacia do Parlamento.</li>
<li><b>Declaração de Independência dos EUA</b> (1776) e <b>Declaração de Direitos da Virgínia</b> (1776).</li>
<li><b>Declaração dos Direitos do Homem e do Cidadão</b> (França, 1789): liberdade, igualdade, propriedade.</li>
<li><b>Constituição Mexicana</b> (1917) e <b>de Weimar</b> (1919): direitos sociais.</li>
<li><b>Carta da ONU</b> (1945) e <b>Declaração Universal dos Direitos Humanos</b> (10/12/1948): marco da internacionalização após as atrocidades da 2ª Guerra.</li>
<li><b>Pactos Internacionais</b> de 1966: Direitos Civis e Políticos; Direitos Econômicos, Sociais e Culturais.</li>
<li><b>Conferência de Viena</b> (1993): universalidade, indivisibilidade e interdependência.</li></ul>`,
['A DUDH foi aprovada como resolução da Assembleia Geral da ONU (não é tratado).', 'A 2ª Guerra Mundial é o grande marco da internacionalização.'],
['10 de dezembro = Dia Internacional dos Direitos Humanos (data da DUDH).']);

T(s, 'cd7', 'Direitos humanos e responsabilidade do Estado', '8',
`<p>O Estado é o principal responsável por <b>respeitar</b> (não violar), <b>proteger</b> (impedir que terceiros violem) e <b>promover/realizar</b> (criar condições para o exercício) os direitos humanos.</p>
<p>No plano interno, a CF/1988, art. 37, § 6º, estabelece a <b>responsabilidade civil objetiva</b> do Estado: as pessoas jurídicas de direito público respondem pelos danos que seus agentes causarem a terceiros, independentemente de culpa, assegurado o direito de regresso contra o agente com dolo ou culpa.</p>
<p>No plano internacional, o Brasil pode ser responsabilizado perante a Corte Interamericana de Direitos Humanos (casos Damião Ximenes, Maria da Penha na Comissão, Favela Nova Brasília). A federalização de graves violações (incidente de deslocamento de competência, CF art. 109, § 5º) pode ser pedida pelo Procurador-Geral da República ao STJ.</p>
<p>Para agentes de segurança: uso da força pautado por legalidade, necessidade, proporcionalidade e moderação.</p>`,
['Responsabilidade objetiva = não precisa provar culpa do Estado, só o dano e o nexo causal.', 'O agente responde em ação regressiva, se agiu com dolo ou culpa.'],
['Estado: RESPEITA, PROTEGE e PROMOVE.']);
}

{
const s = sub({ id: 'at', nome: 'Atualidades (Prova Discursiva)', prova: 'P3', sim: 0, cor: '#8a94a6', icon: 'pen' });

T(s, 'at1', 'Como a prova discursiva é corrigida', 'Edital 9',
`<p>A discursiva vale <b>30 pontos</b>: texto dissertativo de <b>até 30 linhas</b> sobre temas de Atualidades. Só é corrigida a prova de quem foi aprovado nas objetivas dentro do número previsto (840 AC e 210 PPIQ para o Cargo 2).</p>
<p>Fórmula: <b>NPD = NC − 6 × NE ÷ TL</b>, em que NC é a nota de conteúdo (até 30), NE o número de erros gramaticais e TL o número de linhas efetivamente escritas. É aprovado quem obtém <b>NPD ≥ 15</b>.</p>
<p>O texto definitivo deve ser escrito à caneta preta, sem qualquer marca de identificação. Linhas além de 30 e trechos fora do espaço são desconsiderados. Fuga ao tema ou texto em branco = zero.</p>`,
['Cada erro custa 6/TL pontos: com 30 linhas, 0,2 ponto por erro.', 'Escrever poucas linhas aumenta o peso de cada erro.', 'Atender a TODOS os tópicos do comando é o que dá nota de conteúdo.'],
['Escreva entre 25 e 30 linhas: dilui a penalidade por erro.']);

T(s, 'at2', 'Estrutura do texto dissertativo', 'Edital 9.7',
`<p><b>Introdução</b> (4-6 linhas): contextualize o tema e apresente a tese. <b>Desenvolvimento</b> (2 ou 3 parágrafos de 6-8 linhas): um argumento por parágrafo, respondendo aos tópicos do comando na ordem pedida, com dados, exemplos e causas/consequências. <b>Conclusão</b> (4-5 linhas): retome a tese e proponha encaminhamentos.</p>
<p>O Cebraspe costuma pedir que o texto aborde 2 ou 3 aspectos específicos. Faça um parágrafo para cada aspecto e use as palavras do comando no início do parágrafo, facilitando a correção.</p>
<p>Evite: gírias, primeira pessoa do singular, perguntas retóricas, frases muito longas, clichês e informações duvidosas.</p>`,
['Use conectivos variados para a coesão (além disso, entretanto, portanto).', 'Prefira períodos de até 3 linhas.'],
['Um tópico do comando = um parágrafo.']);

T(s, 'at3', 'Eixos temáticos para estudar', '1',
`<p>O edital cita: segurança, transportes, política, economia, sociedade, educação, saúde, cultura, tecnologia, energia, relações internacionais, desenvolvimento sustentável e ecologia. Para um concurso de bombeiro, priorize:</p>
<ul><li><b>Mudanças climáticas e eventos extremos</b>: enchentes, secas, ondas de calor, incêndios florestais; COP30 em Belém (2025).</li>
<li><b>Defesa civil e gestão de riscos de desastres</b>: prevenção, mapeamento de áreas de risco, alertas por celular (Defesa Civil Alerta), cidades resilientes.</li>
<li><b>Segurança em edificações e eventos</b>: lições de tragédias (Boate Kiss, 2013) e a Lei 13.425/2017 ("Lei Kiss").</li>
<li><b>Afundamento do solo em Maceió</b> (mineração de sal-gema): impactos sociais, ambientais e de defesa civil.</li>
<li><b>Saúde pública</b>: arboviroses (dengue, chikungunya), vacinação, saúde mental de profissionais de segurança.</li>
<li><b>Tecnologia</b>: inteligência artificial, drones em resgates, proteção de dados (LGPD), desinformação.</li>
<li><b>Energia e sustentabilidade</b>: transição energética, energia solar e eólica no Nordeste, riscos de baterias de lítio e veículos elétricos em incêndios.</li></ul>`,
['Tenha 2 ou 3 dados e exemplos concretos por eixo.', 'Relacione os temas à atuação do bombeiro militar sempre que o comando permitir.'],
['Treine 1 redação por semana com tempo cronometrado (cerca de 1h).']);
}
