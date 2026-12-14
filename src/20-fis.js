{
const s = sub({ id: 'fs', nome: 'Física', prova: 'P2', sim: 20, cor: '#ff5d8f', icon: 'atom' });

T(s, 'fs1', 'Vetores e sistemas de forças', '1, 1.1 a 1.5',
`<p><b>Grandezas vetoriais</b> têm módulo, direção e sentido (força, velocidade, aceleração). <b>Escalares</b> têm só módulo (massa, tempo, temperatura, energia).</p>
<ul><li><b>Mesma direção e sentido</b>: a resultante é a soma (R = F₁ + F₂).</li>
<li><b>Mesma direção e sentidos opostos</b>: a resultante é a diferença, no sentido da maior (R = F₁ − F₂).</li>
<li><b>Duas forças concorrentes</b> (formando ângulo θ): R² = F₁² + F₂² + 2F₁F₂cos θ. Perpendiculares (90°): R² = F₁² + F₂² (Pitágoras).</li>
<li>Limites: |F₁ − F₂| ≤ R ≤ F₁ + F₂.</li>
<li><b>Representação gráfica</b>: regra do paralelogramo ou do polígono (ponta de um na origem do outro).</li>
<li><b>Binário</b> (conjugado): par de forças de mesmo módulo, mesma direção e sentidos opostos, com linhas de ação diferentes. A resultante é nula, mas produz <b>rotação</b>; momento do binário M = F · d (d = distância entre as linhas de ação).</li></ul>`,
['Forças de 3 N e 4 N perpendiculares → resultante 5 N.', 'Binário: resultante zero, momento diferente de zero (ex.: girar um volante com as duas mãos).', 'Momento (torque) = força × braço de alavanca.'],
['Triângulo 3-4-5 resolve muita questão de vetores perpendiculares.']);

T(s, 'fs2', 'Movimento retilíneo: MRU e MRUV', '2.1, 2.2',
`<p><b>Velocidade média</b> = Δs/Δt. Conversão: km/h ÷ 3,6 = m/s.</p>
<p><b>MRU</b> (velocidade constante, aceleração nula): s = s₀ + v·t. Gráfico s×t é reta; v×t é reta horizontal.</p>
<p><b>MRUV</b> (aceleração constante):</p>
<ul><li>v = v₀ + a·t</li><li>s = s₀ + v₀·t + a·t²/2</li><li><b>Torricelli</b>: v² = v₀² + 2a·Δs (sem tempo)</li></ul>
<p>No gráfico v×t, a <b>área</b> sob a curva é o deslocamento e a <b>inclinação</b> é a aceleração. <b>Queda livre</b>: MRUV com a = g ≈ 10 m/s², desprezando o ar.</p>`,
['Movimento acelerado: v e a com mesmo sinal; retardado: sinais opostos.', 'Na queda livre, todos os corpos caem com a mesma aceleração, independentemente da massa.', '72 km/h = 20 m/s; 108 km/h = 30 m/s.'],
['Sem tempo na questão? Use Torricelli. "Sorvetão": s = s₀ + v₀t + at²/2.']);

T(s, 'fs3', 'Lançamento de projéteis e movimento circular uniforme', '2.3',
`<p><b>Lançamento oblíquo</b>: decomponha a velocidade: horizontal vₓ = v₀cos θ (MRU, constante) e vertical v_y = v₀sen θ (MRUV com −g). No ponto mais alto, v_y = 0 (mas vₓ continua). Alcance máximo ocorre a <b>45°</b>; ângulos complementares (30° e 60°) dão o mesmo alcance.</p>
<p><b>Lançamento horizontal</b>: o tempo de queda depende só da altura (t = √(2h/g)), igual ao de um corpo largado do mesmo ponto.</p>
<p><b>MCU</b>: velocidade escalar constante, mas a velocidade vetorial muda de direção, então há <b>aceleração centrípeta</b> a_c = v²/R, apontando para o centro. Período T (tempo de uma volta), frequência f = 1/T, velocidade angular ω = 2π/T, v = ω·R.</p>`,
['No MCU, a velocidade não é constante como vetor: há aceleração.', 'O jato d\'água de um esguicho descreve uma parábola; 45° maximiza o alcance (sem resistência do ar).'],
['45° = alcance máximo. Complementares = mesmo alcance.']);

T(s, 'fs4', 'Leis de Newton', '2.4',
`<ul><li><b>1ª lei (inércia)</b>: um corpo permanece em repouso ou em MRU se a resultante das forças for nula. Por isso usamos cinto de segurança.</li>
<li><b>2ª lei (princípio fundamental)</b>: F_R = m·a. Unidade: newton (N = kg·m/s²).</li>
<li><b>3ª lei (ação e reação)</b>: forças de mesmo módulo e direção, sentidos opostos, aplicadas em <b>corpos diferentes</b> — por isso não se anulam. Ex.: o recuo da mangueira de incêndio quando a água sai em alta velocidade.</li></ul>
<p><b>Peso</b>: P = m·g (força). Massa é a quantidade de matéria (kg) e não muda com o lugar. <b>Normal</b>: força de contato perpendicular à superfície. <b>Atrito</b>: F_at = μ·N, contrário ao deslizamento. <b>Tração</b>: força em cordas e cabos.</p>`,
['Peso e normal NÃO são par ação-reação (atuam no mesmo corpo).', 'Massa não muda na Lua; peso muda.', 'Resultante nula não significa repouso: pode ser MRU.'],
['Ação e reação: corpos <b>diferentes</b>, nunca se anulam.']);

T(s, 'fs5', 'Gravitação universal, Kepler e rotação da Terra', '2.5, 2.6, 2.7',
`<p><b>Lei da Gravitação</b> (Newton): F = G·M·m/d². A força é proporcional às massas e inversamente proporcional ao <b>quadrado</b> da distância: dobrando a distância, a força cai para 1/4.</p>
<p><b>Leis de Kepler</b>:</p>
<ul><li>1ª (órbitas): os planetas descrevem <b>elipses</b>, com o Sol em um dos focos.</li>
<li>2ª (áreas): o raio vetor varre áreas iguais em tempos iguais → o planeta é mais rápido no <b>periélio</b> (perto do Sol) e mais lento no afélio.</li>
<li>3ª (períodos): T²/R³ = constante → planetas mais distantes têm períodos maiores.</li></ul>
<p><b>Rotação da Terra</b>: giro em torno do próprio eixo (≈ 24 h), de oeste para leste, causando dia e noite e o movimento aparente do Sol. <b>Translação</b>: volta ao redor do Sol (≈ 365 dias); com a inclinação do eixo (~23,5°), explica as estações do ano.</p>`,
['As estações NÃO são causadas pela distância Terra–Sol, e sim pela inclinação do eixo.', 'Astronautas em órbita "flutuam" porque estão em queda livre contínua, não por ausência de gravidade.'],
['Distância × 2 → força ÷ 4 (inverso do quadrado).']);

T(s, 'fs6', 'Trabalho, potência, rendimento e energia', '2.8, 2.9',
`<ul><li><b>Trabalho</b>: τ = F·d·cos θ (joule, J). Força perpendicular ao deslocamento não realiza trabalho.</li>
<li><b>Energia cinética</b>: Ec = m·v²/2 (dobrar a velocidade quadruplica a energia).</li>
<li><b>Energia potencial gravitacional</b>: Ep = m·g·h. <b>Elástica</b>: Ep = k·x²/2.</li>
<li><b>Energia mecânica</b> = Ec + Ep. Sem atrito (sistema conservativo), ela se <b>conserva</b>: um corpo largado de altura h chega ao solo com v = √(2gh).</li>
<li><b>Teorema da energia cinética</b>: τ_total = ΔEc.</li>
<li><b>Potência</b>: P = τ/Δt = F·v (watt, W). 1 cv ≈ 735 W; 1 HP ≈ 746 W.</li>
<li><b>Rendimento</b>: η = P_útil / P_total (sempre menor que 1 em máquinas reais).</li></ul>`,
['Com atrito, parte da energia mecânica vira térmica: a energia total se conserva, a mecânica não.', 'Ec depende do quadrado da velocidade: por isso colisões em alta velocidade são tão destrutivas.'],
['v = √(2gh): de 5 m, chega a 10 m/s; de 20 m, a 20 m/s.']);

T(s, 'fs7', 'Densidade, pressão, Stevin, Pascal e Arquimedes', '3, 3.1',
`<p><b>Densidade</b>: d = m/V (água: 1 g/cm³ = 1.000 kg/m³). <b>Pressão</b>: p = F/A (pascal, Pa). Mesma força em área menor → pressão maior.</p>
<p><b>Lei de Stevin</b>: p = p_atm + d·g·h. Na água, a pressão aumenta cerca de <b>1 atm a cada 10 m</b> de profundidade. A pressão depende da profundidade, não do formato do recipiente (vasos comunicantes).</p>
<p><b>Princípio de Pascal</b>: um acréscimo de pressão num fluido em equilíbrio transmite-se integralmente a todos os pontos. Base da <b>prensa hidráulica</b> e dos <b>freios hidráulicos</b>: F₁/A₁ = F₂/A₂.</p>
<p><b>Princípio de Arquimedes</b>: todo corpo imerso recebe um <b>empuxo</b> vertical para cima igual ao peso do fluido deslocado: E = d_fluido·V_imerso·g. Flutua se d_corpo &lt; d_fluido.</p>`,
['Mergulhador a 20 m: pressão total ≈ 3 atm (1 do ar + 2 da água).', 'Empuxo depende da densidade do FLUIDO e do volume imerso, não da massa do corpo.', 'Na prensa hidráulica, ganha-se força, mas não energia (o pistão maior se desloca menos).'],
['Stevin: +1 atm a cada 10 m de água.']);

T(s, 'fs8', 'Temperatura, calor e trocas de calor', '4, 4.1, 4.2, 4.3',
`<p><b>Temperatura</b> mede o grau de agitação das moléculas. <b>Calor</b> é energia térmica em trânsito, do corpo mais quente para o mais frio, até o <b>equilíbrio térmico</b> (lei zero da termodinâmica).</p>
<p>Escalas: T_C/5 = (T_F − 32)/9 = (T_K − 273)/5. 0 °C = 32 °F = 273 K; 100 °C = 212 °F = 373 K.</p>
<ul><li><b>Calor sensível</b> (muda a temperatura): Q = m·c·ΔT (c = calor específico; água: 1 cal/g·°C).</li>
<li><b>Calor latente</b> (muda o estado físico, temperatura constante): Q = m·L (fusão do gelo: 80 cal/g; vaporização da água: 540 cal/g).</li>
<li><b>Capacidade térmica</b>: C = m·c.</li>
<li>Trocas em sistema isolado: ΣQ = 0 (calor cedido + calor recebido = 0).</li></ul>
<p>A água é excelente agente extintor por <b>resfriamento</b>: alto calor específico e enorme calor latente de vaporização.</p>`,
['Durante a mudança de fase, a temperatura não varia.', '1 cal ≈ 4,18 J.', 'Corpos não "contêm" calor: contêm energia interna.'],
['"Que MACeTe": Q = m·c·ΔT.']);

T(s, 'fs9', 'Dilatação térmica e dilatação anômala da água', '4.4, 4.5',
`<p>Ao aquecer, a maioria dos materiais se dilata.</p>
<ul><li><b>Linear</b>: ΔL = L₀·α·ΔT.</li><li><b>Superficial</b>: ΔA = A₀·β·ΔT, com β = 2α.</li><li><b>Volumétrica</b>: ΔV = V₀·γ·ΔT, com γ = 3α.</li></ul>
<p>Aplicações: juntas de dilatação em pontes e trilhos; lâmina bimetálica (termostatos, detectores de calor); colapso de estruturas metálicas em incêndios (o aço perde resistência e se dilata).</p>
<p><b>Dilatação anômala da água</b>: entre <b>0 °C e 4 °C</b>, a água se contrai ao ser aquecida. Por isso sua <b>densidade máxima ocorre a 4 °C</b>. O gelo é menos denso que a água líquida e flutua; lagos congelam de cima para baixo, preservando a vida no fundo.</p>`,
['Um furo numa chapa aumenta quando a chapa é aquecida (dilata como se fosse do mesmo material).', 'A água congelando dentro de canos pode rompê-los (aumenta de volume).'],
['β = 2α e γ = 3α (linha, área, volume = 1, 2, 3).']);

T(s, 'fs10', 'Processos de propagação do calor', '4.6',
`<ul><li><b>Condução</b>: transferência de energia de partícula a partícula, sem transporte de matéria; predomina em <b>sólidos</b>. Metais são bons condutores; madeira, ar, lã e isopor são isolantes. Lei de Fourier: fluxo proporcional à área e à diferença de temperatura, inversamente proporcional à espessura.</li>
<li><b>Convecção</b>: transporte de matéria em <b>fluidos</b> (líquidos e gases) por diferença de densidade: o fluido quente sobe e o frio desce (correntes de convecção). Em incêndios, é a principal responsável pela propagação vertical da fumaça e dos gases quentes, que se acumulam no teto.</li>
<li><b>Irradiação</b>: ondas eletromagnéticas (infravermelho); <b>não precisa de meio material</b> (calor do Sol atravessa o vácuo). Superfícies escuras absorvem e emitem mais.</li></ul>
<p>A garrafa térmica minimiza os três: vácuo entre paredes (condução e convecção) e paredes espelhadas (irradiação).</p>`,
['No vácuo só há irradiação.', 'O congelador fica em cima da geladeira para favorecer a convecção.', 'Em incêndio, fique abaixo da camada de fumaça: ar mais frio e limpo perto do chão.'],
['<b>C</b>ondução = <b>C</b>ontato. Con<b>V</b>ecção = <b>V</b>ai e vem do fluido. <b>I</b>rradiação = <b>I</b>nfravermelho.']);

T(s, 'fs11', 'Óptica geométrica: visão e defeitos visuais', '5, 5.1',
`<p>Princípios: propagação retilínea da luz, independência dos raios e reversibilidade. Reflexão (ângulo de incidência = ângulo de reflexão) e refração (mudança de velocidade e direção ao trocar de meio).</p>
<p>O <b>olho</b> funciona como uma lente convergente (cristalino) que projeta imagem real, invertida e menor na <b>retina</b>. A acomodação visual é feita pelos músculos ciliares, que mudam a curvatura do cristalino.</p>
<ul><li><b>Miopia</b>: olho "longo"; imagem antes da retina; dificuldade de ver de <b>longe</b>. Correção: lente <b>divergente</b>.</li>
<li><b>Hipermetropia</b>: olho "curto"; imagem depois da retina; dificuldade de ver de <b>perto</b>. Correção: lente <b>convergente</b>.</li>
<li><b>Presbiopia</b> (vista cansada): perda de acomodação com a idade; correção convergente.</li>
<li><b>Astigmatismo</b>: curvatura irregular da córnea; correção: lente <b>cilíndrica</b>.</li></ul>`,
['Vergência (dioptria, "graus") = 1/f, com f em metros.', 'Lente divergente: vergência negativa (míopes usam "−").'],
['<b>M</b>iope → lente <b>M</b>enos (divergente). <b>H</b>ipermetrope → lente <b>H</b>... mais (convergente).']);

T(s, 'fs12', 'Som: natureza, propagação e qualidades', '6, 6.1, 6.2',
`<p>O som é uma onda <b>mecânica</b> e <b>longitudinal</b>: precisa de meio material e <b>não se propaga no vácuo</b>. Velocidade no ar ≈ 340 m/s; é maior em líquidos (~1.500 m/s na água) e ainda maior em sólidos.</p>
<p>v = λ·f. Faixa audível humana: ~20 Hz a 20.000 Hz. Abaixo: infrassom; acima: ultrassom.</p>
<p><b>Qualidades fisiológicas</b>:</p>
<ul><li><b>Altura</b>: depende da <b>frequência</b> — som alto (agudo) x baixo (grave).</li>
<li><b>Intensidade</b> (volume): depende da <b>amplitude</b>/energia — som forte x fraco; medida em decibéis (dB).</li>
<li><b>Timbre</b>: depende da <b>forma da onda</b> (harmônicos); distingue vozes e instrumentos tocando a mesma nota.</li></ul>
<p>Fenômenos: eco (reflexão), ressonância, <b>efeito Doppler</b> (sirene que se aproxima parece mais aguda; ao se afastar, mais grave).</p>`,
['Na linguagem física, "som alto" é agudo, não forte.', 'O efeito Doppler muda a frequência PERCEBIDA, não a emitida.'],
['<b>A</b>ltura = frequ<b>ê</b>ncia; <b>I</b>ntensidade = amplitude; <b>T</b>imbre = forma da onda.']);

T(s, 'fs13', 'Lei de Coulomb, corrente, circuitos e efeito Joule', '7, 7.1 a 7.4',
`<p><b>Coulomb</b>: F = k·|Q₁·Q₂|/d². Cargas de mesmo sinal se repelem; de sinais opostos se atraem. Dobrando a distância, a força cai para 1/4.</p>
<p><b>Corrente elétrica</b>: i = ΔQ/Δt (ampère, A). <b>Lei de Ohm</b>: U = R·i. <b>Potência</b>: P = U·i = R·i² = U²/R. Energia: E = P·Δt (kWh).</p>
<p><b>Associações de resistores</b>: série (mesma corrente; R_eq = soma) e paralelo (mesma tensão; 1/R_eq = soma dos inversos). Instalações residenciais são em <b>paralelo</b>.</p>
<p><b>Efeito Joule</b>: conversão de energia elétrica em térmica quando a corrente atravessa um resistor. Base de chuveiros, ferros e fusíveis, mas também causa de incêndios por <b>sobrecarga</b> (muitos aparelhos num "benjamim") e fios subdimensionados.</p>
<p>Disjuntores e fusíveis interrompem o circuito quando a corrente excede o limite.</p>`,
['Em série, se uma lâmpada queima, todas apagam; em paralelo, não.', 'Chuveiro no "inverno": resistência menor → maior potência (com U constante, P = U²/R).'],
['"Você Ri" — U = R·i. "PUi" — P = U·i.']);

T(s, 'fs14', 'Efeitos fisiológicos da corrente elétrica', '7.5',
`<p>O que causa danos ao corpo é a <b>corrente</b> que o atravessa (e o caminho que percorre), não a tensão isoladamente. A tensão importa porque, com a resistência do corpo, determina a corrente (i = U/R). Pele molhada reduz a resistência e aumenta a corrente.</p>
<ul><li>~1 mA: limiar de percepção (formigamento).</li>
<li>~10 mA a 20 mA: contrações musculares; a pessoa pode não conseguir soltar o condutor ("agarramento").</li>
<li>~20 mA a 100 mA: dificuldade respiratória, asfixia.</li>
<li>Acima de ~100 mA: risco de <b>fibrilação ventricular</b> (principal causa de morte por choque).</li>
<li>Correntes altas: queimaduras graves (efeito Joule), inclusive internas.</li></ul>
<p>No atendimento: desligue a fonte ou afaste a vítima com material isolante seco; nunca toque diretamente na vítima ainda energizada; inicie RCP se houver parada.</p>`,
['Corrente que passa pelo tórax (mão-mão, mão-pé) é a mais perigosa.', 'Corrente alternada de baixa frequência (60 Hz) é mais perigosa que a contínua para fibrilação.'],
['"Quem mata é a corrente, quem empurra é a tensão."']);

T(s, 'fs15', 'Campo magnético e ímãs', '7.6, 7.7',
`<p>Todo ímã tem <b>polo norte e polo sul</b>; polos iguais se repelem e opostos se atraem. Os polos são <b>inseparáveis</b>: ao quebrar um ímã, surgem dois ímãs completos.</p>
<p>As linhas de campo saem do polo norte e entram no polo sul (por fora do ímã). A Terra é um grande ímã: o <b>polo norte geográfico</b> fica próximo ao <b>polo sul magnético</b> — por isso o norte da bússola aponta para lá.</p>
<p><b>Oersted</b>: corrente elétrica gera campo magnético (regra da mão direita). <b>Faraday</b>: variação de fluxo magnético induz corrente (base de geradores e transformadores). Materiais <b>ferromagnéticos</b> (ferro, níquel, cobalto) são fortemente atraídos; o aquecimento acima da temperatura de Curie elimina o magnetismo.</p>`,
['Não existe monopolo magnético.', 'Força magnética sobre carga: F = q·v·B·sen θ (zero se v for paralela a B).'],
['Polo norte da bússola aponta para o polo SUL magnético (que fica no norte geográfico).']);

T(s, 'fs16', 'Aplicações: fotoelétrico, estufa, brisas, relâmpagos', '8, 8.1 a 8.4',
`<ul><li><b>Efeito fotoelétrico</b>: emissão de elétrons por um metal atingido por luz de frequência suficientemente alta. Depende da <b>frequência</b> (energia do fóton E = h·f), não da intensidade. Explicado por Einstein (Nobel de 1921); base das células fotovoltaicas e sensores.</li>
<li><b>Efeito estufa</b>: gases (CO₂, CH₄, vapor d'água, N₂O) deixam passar a luz solar, mas retêm parte do infravermelho emitido pela superfície. É natural e essencial à vida; sua <b>intensificação</b> por emissões humanas causa o aquecimento global.</li>
<li><b>Brisas litorâneas</b>: durante o dia, a terra aquece mais rápido que o mar (menor calor específico); o ar sobre a terra sobe e a brisa sopra <b>do mar para a terra</b> (brisa marítima). À noite, a terra esfria mais rápido e a brisa sopra <b>da terra para o mar</b> (brisa terrestre). É convecção.</li>
<li><b>Relâmpagos e trovões</b>: descargas elétricas entre nuvens ou entre nuvem e solo. O <b>trovão</b> é a onda sonora gerada pela expansão violenta do ar aquecido. Vemos o relâmpago antes porque a luz é muito mais rápida que o som: a cada ~3 s de intervalo, ~1 km de distância.</li></ul>`,
['Aumentar a intensidade da luz aumenta o número de elétrons, não a energia de cada um.', 'Para-raios oferece caminho preferencial à descarga (poder das pontas).'],
['Dia: Mar → Terra. Noite: Terra → Mar.']);

T(s, 'fs17', 'Radioatividade, radiações ionizantes e decaimento', '9',
`<p><b>Radioatividade</b> é a emissão espontânea de partículas ou ondas por núcleos instáveis.</p>
<ul><li><b>Alfa (α)</b>: 2 prótons + 2 nêutrons (núcleo de hélio). Baixo poder de penetração (barrado por papel ou pele), mas muito ionizante. Ao emitir, Z diminui 2 e A diminui 4.</li>
<li><b>Beta (β⁻)</b>: elétron emitido do núcleo (nêutron vira próton). Penetração média (barrado por alumínio fino). Z aumenta 1, A não muda.</li>
<li><b>Gama (γ)</b>: onda eletromagnética de alta energia, sem massa e sem carga; altíssima penetração (exige chumbo ou concreto espesso).</li></ul>
<p><b>Meia-vida</b>: tempo para metade dos núcleos decair. Após n meias-vidas, resta 1/2ⁿ. <b>Radiações ionizantes</b> (α, β, γ, raios X) arrancam elétrons de átomos e podem danificar o DNA. Proteção radiológica: <b>tempo</b> (menor exposição), <b>distância</b> (maior) e <b>blindagem</b>.</p>`,
['Após 3 meias-vidas resta 1/8 da amostra.', 'Penetração: γ &gt; β &gt; α. Poder de ionização: α &gt; β &gt; γ.', 'Acidente com césio-137 em Goiânia (1987) é exemplo clássico.'],
['Proteção: TDB — Tempo, Distância, Blindagem.']);
}
