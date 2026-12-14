{
const s = sub({ id: 'in', nome: 'Língua Inglesa', prova: 'P1', sim: 5, cor: '#5b8cff', icon: 'globe' });

T(s, 'in1', 'Compreensão de textos em inglês', '1',
`<p>O Cebraspe apresenta um texto (geralmente notícia ou artigo sobre segurança, saúde, clima, tecnologia ou desastres) e itens em português ou inglês para julgar. Estratégias:</p>
<ul><li><b>Skimming</b>: leitura rápida para captar a ideia geral (título, primeira e última frases dos parágrafos).</li>
<li><b>Scanning</b>: busca de informação específica (datas, números, nomes).</li>
<li><b>Cognatos</b>: palavras parecidas com o português (emergency, rescue, prevention).</li>
<li><b>Falsos cognatos</b>: palavras parecidas com sentido diferente (actually = na verdade; pretend = fingir).</li>
<li><b>Palavras-chave e referência</b>: identificar a que "it", "they", "this", "which" se referem.</li></ul>`,
['Leia os itens antes do texto para saber o que procurar.', 'Itens que exigem conhecimento externo ao texto tendem a estar errados: julgue pelo texto.', 'Cuidado com quantificadores: some, most, all, few, a few, little.', 'O vocabulário de bombeiros (fire, firefighter, blaze, wildfire, flood, rescue, smoke, injured) é frequente.'],
['Fire<b>fighter</b> = bombeiro; fire <b>brigade/department</b> = corpo de bombeiros; <b>blaze</b> = incêndio grande.']);

T(s, 'in2', 'Tempos verbais e modais', '2',
`<ul><li><b>Simple present</b>: hábitos e verdades (Firefighters <u>work</u> in shifts). 3ª pessoa recebe -s.</li>
<li><b>Present continuous</b>: ação em andamento (They <u>are fighting</u> the fire).</li>
<li><b>Simple past</b>: ação concluída (The building <u>collapsed</u>).</li>
<li><b>Present perfect</b> (have/has + particípio): passado com relação ao presente (The fire <u>has spread</u>).</li>
<li><b>Future</b>: will + verbo; be going to (planos).</li>
<li><b>Passive voice</b>: be + particípio (Three people <u>were rescued</u>).</li></ul>
<p><b>Modais</b>: <i>can</i> (habilidade/permissão), <i>could</i> (possibilidade/passado de can), <i>may/might</i> (possibilidade), <i>must</i> (obrigação forte/dedução), <i>should</i> (conselho/recomendação), <i>would</i> (condicional), <i>have to</i> (obrigação externa).</p>`,
['"Should" indica recomendação, não obrigação: item que traduz should como "deve obrigatoriamente" está errado.', '"May" expressa possibilidade, não certeza.', 'Verbos irregulares comuns: burn-burnt, spread-spread, fall-fell, catch-caught.'],
['MUST = tem que; SHOULD = deveria; MAY/MIGHT = talvez.']);

T(s, 'in3', 'Conectivos, pronomes e falsos cognatos', '2',
`<p><b>Conectivos</b>: <i>however, nevertheless, yet, but</i> (contraste); <i>although, though, even though</i> (concessão); <i>therefore, thus, hence, so</i> (conclusão); <i>because, since, as, due to</i> (causa); <i>moreover, furthermore, in addition</i> (adição); <i>unless</i> (a menos que); <i>whereas</i> (enquanto, contraste).</p>
<p><b>Pronomes relativos</b>: who (pessoas), which (coisas), that (ambos), whose (posse), where (lugar).</p>
<p><b>Falsos cognatos</b>: actually (na verdade), eventually (finalmente), assist (ajudar), attend (frequentar), injury (ferimento), library (biblioteca), push (empurrar), realize (perceber), sensible (sensato), exquisite (requintado), college (faculdade).</p>`,
['"Since" pode ser causa (já que) ou tempo (desde).', '"Unless" = if not.', '"Injury" é lesão física, não injúria.'],
['HOWEVER = PORÉM. THEREFORE = PORTANTO.']);
}

{
const s = sub({ id: 'if', nome: 'Noções de Informática', prova: 'P1', sim: 6, cor: '#00b4d8', icon: 'monitor' });

T(s, 'if1', 'Sistema operacional Windows', '1',
`<p>O sistema operacional gerencia hardware, memória, processos e arquivos. No <b>Windows 10/11</b>:</p>
<ul><li><b>Explorador de Arquivos</b> (Win+E): navega por pastas; "Este Computador" mostra unidades.</li>
<li><b>Lixeira</b>: guarda arquivos excluídos de discos locais; Shift+Delete exclui permanentemente. Arquivos de pen drive e rede não vão para a Lixeira.</li>
<li><b>Área de Transferência</b>: Ctrl+C, Ctrl+X, Ctrl+V; Win+V abre o histórico.</li>
<li>Atalhos: Win+D (mostra a área de trabalho), Win+L (bloqueia), Alt+Tab (alterna janelas), Ctrl+Shift+Esc (Gerenciador de Tarefas), F2 (renomear), Win+I (Configurações).</li>
<li><b>Painel de Controle/Configurações</b>: contas de usuário, rede, atualizações (Windows Update).</li>
<li>Sistema de arquivos padrão: <b>NTFS</b> (permite permissões e arquivos grandes); pen drives costumam usar FAT32 ou exFAT.</li></ul>`,
['Arrastar arquivo para outra pasta da mesma unidade = mover; para outra unidade = copiar.', 'Ctrl + arrastar = copiar; Shift + arrastar = mover.', 'Atalho (.lnk) é apenas um ponteiro: excluí-lo não apaga o arquivo original.', 'Nomes de arquivo não aceitam \\ / : * ? " < > |.'],
['Win+L = <b>L</b>ock (bloquear). Win+E = <b>E</b>xplorer.']);

T(s, 'if2', 'Sistema operacional Linux', '1',
`<p>O Linux é um <b>núcleo (kernel)</b> livre e de código aberto (licença GPL), distribuído em <b>distribuições</b> (Ubuntu, Debian, Fedora, Mint). É multiusuário e multitarefa.</p>
<ul><li>Estrutura de diretórios a partir da raiz <b>/</b>: /home (usuários), /etc (configurações), /bin (binários essenciais), /root (pasta do superusuário), /tmp (temporários), /dev (dispositivos).</li>
<li>Diferencia maiúsculas de minúsculas (case sensitive).</li>
<li>Comandos: <code>ls</code> (lista), <code>cd</code> (muda diretório), <code>pwd</code> (mostra o diretório atual), <code>mkdir</code> (cria pasta), <code>rm</code> (remove), <code>cp</code> (copia), <code>mv</code> (move/renomeia), <code>chmod</code> (permissões), <code>sudo</code> (executa como superusuário), <code>cat</code> (exibe conteúdo).</li>
<li>Superusuário: <b>root</b>. Arquivos ocultos começam com ponto (.bashrc).</li></ul>`,
['Permissões: r (ler=4), w (escrever=2), x (executar=1) para dono, grupo e outros. chmod 755 = rwxr-xr-x.', 'O Linux não usa letras de unidade (C:); dispositivos são montados em pastas (/media, /mnt).', 'Software livre: liberdade de executar, estudar, modificar e redistribuir.'],
['755: dono faz tudo (7), os outros só leem e executam (5).']);

T(s, 'if3', 'Edição de textos (Word e Writer)', '2',
`<p><b>Microsoft Word</b> (.docx) e <b>LibreOffice/BrOffice Writer</b> (.odt) são editores de texto.</p>
<ul><li>Atalhos Word: Ctrl+N (negrito), Ctrl+I (itálico), Ctrl+S (sublinhado), Ctrl+B (salvar), Ctrl+O (novo), Ctrl+A (abrir), Ctrl+T (selecionar tudo), Ctrl+E (centralizar), Ctrl+J (justificar), Ctrl+P (imprimir), Ctrl+L (localizar), Ctrl+U (substituir).</li>
<li>Atalhos Writer: Ctrl+B (negrito, de <i>bold</i>), Ctrl+I (itálico), Ctrl+U (sublinhado), Ctrl+S (salvar), Ctrl+N (novo), Ctrl+O (abrir), Ctrl+A (selecionar tudo), Ctrl+E (centralizar), Ctrl+J (justificar), Ctrl+H (localizar e substituir).</li>
<li>Recursos: estilos (base para sumário automático), quebra de página (Ctrl+Enter), cabeçalho e rodapé, controle de alterações, mala direta.</li></ul>`,
['Word em português usa atalhos "aportuguesados" (N = negrito, S = sublinhado). Writer usa os em inglês (B = bold, U = underline).', 'Sumário automático depende do uso de estilos de título.', 'O Writer abre e salva arquivos .docx, e o Word abre .odt.'],
['Word = português (Negrito = Ctrl+N). Writer = inglês (Bold = Ctrl+B).']);

T(s, 'if4', 'Planilhas (Excel e Calc)', '2',
`<p>Planilhas são formadas por células (coluna + linha, ex.: B3). Fórmulas começam com <b>=</b> (no Calc também aceitam +/-).</p>
<ul><li>Funções: =SOMA(A1:A5), =MÉDIA(), =MÁXIMO(), =MÍNIMO(), =CONT.NÚM() (conta números), =CONT.VALORES() (conta não vazias), =CONT.SE(intervalo;critério), =SOMASE(), =SE(teste;verdadeiro;falso), =PROCV(valor;tabela;coluna;0).</li>
<li><b>Referências</b>: relativa (A1, muda ao copiar), absoluta ($A$1, fixa), mista ($A1 ou A$1).</li>
<li>Intervalos: dois-pontos (A1:A5 = de A1 a A5); ponto e vírgula (A1;A5 = só A1 e A5).</li>
<li>Referência a outra planilha: Excel usa <b>Planilha2!A1</b>; Calc usa <b>Planilha2.A1</b>.</li>
<li>Erros: #DIV/0! (divisão por zero), #NOME? (função inexistente), #REF! (referência inválida), #VALOR! (tipo errado).</li></ul>`,
['Ao copiar =A1*$B$1 uma linha para baixo, vira =A2*$B$1.', 'O cifrão "trava" o que vem logo depois dele.', 'Calc usa .ods; Excel, .xlsx.'],
['$ = cadeado. $A$1 trava tudo; $A1 trava só a coluna.']);

T(s, 'if5', 'Apresentações (PowerPoint e Impress)', '2',
`<p><b>PowerPoint</b> (.pptx) e <b>Impress</b> (.odp) criam apresentações em slides.</p>
<ul><li>Iniciar apresentação do começo: <b>F5</b>; do slide atual: <b>Shift+F5</b>. Encerrar: Esc.</li>
<li><b>Slide mestre</b>: define o padrão visual (fontes, cores, logotipos) de todos os slides.</li>
<li><b>Transições</b> agem na passagem entre slides; <b>animações</b> agem em objetos dentro do slide.</li>
<li>Modos de exibição: Normal, Classificação de slides, Anotações, Leitura e Apresentação de slides.</li>
<li>Modo do apresentador: mostra anotações e próximo slide só para o orador.</li></ul>`,
['Alterar o slide mestre altera todos os slides baseados nele.', 'Transição ≠ animação: item que troca os conceitos está errado.'],
['F5 = Começa do 1º. Shift+F5 = Começa do atual.']);

T(s, 'if6', 'Redes, Internet e intranet', '3, 3.1',
`<p><b>Internet</b>: rede mundial pública baseada na pilha <b>TCP/IP</b>. <b>Intranet</b>: rede privada de uma organização que usa as mesmas tecnologias da Internet (TCP/IP, HTTP, navegadores). <b>Extranet</b>: parte da intranet acessível a parceiros externos autorizados.</p>
<ul><li>Classificação por alcance: PAN (pessoal), LAN (local), MAN (metropolitana), WAN (longa distância).</li>
<li>Protocolos: <b>HTTP</b> (páginas, porta 80), <b>HTTPS</b> (páginas com criptografia TLS, porta 443), <b>FTP</b> (transferência de arquivos), <b>SMTP</b> (envio de e-mail), <b>POP3</b> (baixa e-mail para o computador), <b>IMAP</b> (mantém e-mail no servidor e sincroniza), <b>DNS</b> (traduz nomes em IPs), <b>DHCP</b> (atribui IP automaticamente).</li>
<li><b>URL</b>: protocolo://domínio/caminho (https://www.al.gov.br/pagina).</li>
<li>Equipamentos: roteador (interliga redes), switch (interliga dispositivos na LAN), modem, access point (Wi-Fi).</li></ul>`,
['Intranet pode ser acessada remotamente (por VPN, por exemplo): não é verdade que "só funciona dentro do prédio".', 'Intranet não precisa estar conectada à Internet para existir.', 'HTTPS não garante que o site é confiável, só que a conexão é cifrada.'],
['SMTP = <b>S</b>ua <b>M</b>ensagem <b>T</b>á <b>P</b>artindo (envio).']);

T(s, 'if7', 'Navegadores (Edge, Firefox e Chrome)', '3.2',
`<ul><li><b>Navegação privada/anônima</b> (Chrome: Ctrl+Shift+N; Edge: InPrivate Ctrl+Shift+N; Firefox: Ctrl+Shift+P): não grava histórico, cookies e dados de formulário <u>no computador</u> após fechar a janela. Não deixa o usuário anônimo para o provedor, o empregador ou os sites.</li>
<li>Atalhos comuns: Ctrl+T (nova aba), Ctrl+W (fecha aba), Ctrl+Shift+T (reabre aba fechada), Ctrl+H (histórico), Ctrl+J (downloads), Ctrl+D (favoritar), F5 (atualizar), Ctrl+F (localizar na página), F11 (tela cheia).</li>
<li><b>Cookies</b>: pequenos arquivos que os sites gravam para lembrar preferências e sessões.</li>
<li><b>Cache</b>: cópias locais de páginas para carregar mais rápido.</li>
<li>Extensões/complementos adicionam funções ao navegador.</li></ul>`,
['Downloads e favoritos criados no modo anônimo continuam salvos.', 'O Edge atual usa o motor Chromium (mesmo do Chrome).', 'Bloqueador de pop-up é recurso nativo dos navegadores.'],
['Ctrl+Shift+T = "Trazer de volta" a aba fechada.']);

T(s, 'if8', 'Correio eletrônico (Outlook e Thunderbird)', '3.3',
`<p>Endereço: usuario@dominio. Campos: <b>Para</b> (destinatário principal), <b>Cc</b> (cópia visível a todos), <b>Cco</b> (cópia oculta: os demais não veem quem recebeu em Cco).</p>
<ul><li><b>Responder</b>: só ao remetente, sem anexos. <b>Responder a todos</b>: remetente + Para + Cc (nunca Cco). <b>Encaminhar</b>: envia a mensagem (com anexos) a terceiros.</li>
<li>Pastas: Caixa de entrada, Itens enviados, Rascunhos, Caixa de saída (aguardando envio), Lixo eletrônico (spam).</li>
<li><b>Outlook Express</b> (antigo, da Microsoft) e <b>Mozilla Thunderbird</b> (livre) são clientes de e-mail: baixam mensagens via POP3 ou sincronizam via IMAP e enviam via SMTP.</li>
<li>Webmail: acesso ao e-mail pelo navegador, sem cliente instalado.</li></ul>`,
['Quem está em Cco recebe a mensagem, mas não aparece para os outros destinatários.', 'Anexos não acompanham "Responder"; acompanham "Encaminhar".', 'O Thunderbird permite filtros de mensagens e várias contas.'],
['Cco = Cópia "Com Ocultação".']);

T(s, 'if9', 'Busca, grupos de discussão e redes sociais', '3.4, 3.5, 3.6',
`<p><b>Operadores de busca (Google)</b>: aspas para frase exata ("corpo de bombeiros"), sinal de menos para excluir (incêndio -florestal), <b>site:</b> para buscar em um domínio (site:gov.br), <b>filetype:</b> para tipo de arquivo (filetype:pdf), OR para alternativas, * como curinga, define: para definições.</p>
<p><b>Grupos de discussão</b>: fóruns e listas de e-mail em que membros trocam mensagens sobre um tema; podem ser moderados. <b>Redes sociais</b>: plataformas de interação (Instagram, Facebook, X, LinkedIn, WhatsApp). Riscos: exposição de dados, engenharia social, desinformação.</p>`,
['"filetype:pdf edital" retorna só PDFs.', 'Busca não diferencia maiúsculas de minúsculas.', 'Lista de discussão envia as mensagens a todos os inscritos por e-mail.'],
['site: = onde; filetype: = o quê; "aspas" = exatamente.']);

T(s, 'if10', 'Computação e armazenamento em nuvem', '3.7, 5.5',
`<p><b>Cloud computing</b> é o fornecimento de recursos computacionais (servidores, armazenamento, software) pela Internet, sob demanda, com pagamento conforme o uso e elasticidade.</p>
<ul><li><b>SaaS</b> (software como serviço): Gmail, Microsoft 365, Google Docs.</li>
<li><b>PaaS</b> (plataforma como serviço): ambiente para desenvolver e hospedar aplicações.</li>
<li><b>IaaS</b> (infraestrutura como serviço): máquinas virtuais, redes e discos.</li>
<li>Modelos de implantação: nuvem pública, privada, híbrida e comunitária.</li></ul>
<p><b>Cloud storage</b>: armazenamento de arquivos em servidores remotos (Google Drive, OneDrive, Dropbox, iCloud), com sincronização entre dispositivos e compartilhamento por link.</p>`,
['Nuvem exige conexão para acessar dados atualizados, mas muitos serviços permitem cópias off-line sincronizadas depois.', 'Sincronização não é backup: apagar o arquivo localmente pode apagá-lo também na nuvem.'],
['SaaS = você <b>usa</b>; PaaS = você <b>desenvolve</b>; IaaS = você <b>administra</b> a máquina.']);

T(s, 'if11', 'Organização de arquivos, pastas e programas', '4',
`<p>Arquivos são identificados por nome e <b>extensão</b>, que indica o tipo: .docx/.odt (texto), .xlsx/.ods (planilha), .pptx/.odp (apresentação), .pdf, .txt, .jpg/.png (imagem), .mp3 (áudio), .mp4 (vídeo), .exe (executável Windows), .zip/.rar (compactados).</p>
<p>Pastas organizam arquivos em hierarquia (árvore). <b>Caminho absoluto</b>: C:\\Usuarios\\Ana\\Documentos\\relatorio.docx. Duas pastas diferentes podem ter arquivos de mesmo nome; dentro da mesma pasta, não.</p>
<p>Programas são instalados e desinstalados pelo sistema operacional (Configurações > Aplicativos no Windows; gerenciador de pacotes como apt no Linux).</p>`,
['Compactar (zip) reduz o tamanho e agrupa arquivos; não é criptografia.', 'Extensões podem ficar ocultas no Windows (opção do Explorador).', 'Renomear a extensão não converte o formato do arquivo.'],
['Mesma pasta + mesmo nome = conflito. Pastas diferentes = sem problema.']);

T(s, 'if12', 'Segurança: procedimentos e pragas virtuais', '5, 5.1, 5.2',
`<p>Pilares: <b>confidencialidade</b> (só quem pode vê), <b>integridade</b> (não foi alterado), <b>disponibilidade</b> (acessível quando preciso) e <b>autenticidade</b> (origem confirmada). Não repúdio: o autor não pode negar a autoria (assinatura digital).</p>
<ul><li><b>Vírus</b>: precisa de um hospedeiro (arquivo/programa) e de execução para se propagar.</li>
<li><b>Worm</b>: propaga-se sozinho pela rede, explorando falhas, sem hospedeiro.</li>
<li><b>Cavalo de Troia (trojan)</b>: programa aparentemente útil que executa ações maliciosas.</li>
<li><b>Ransomware</b>: sequestra (criptografa) dados e exige resgate.</li>
<li><b>Spyware/keylogger/screenlogger</b>: espionam e capturam teclas/telas.</li>
<li><b>Backdoor</b>: porta dos fundos para acesso remoto. <b>Bot/botnet</b>: máquina zumbi controlada remotamente.</li>
<li><b>Phishing</b>: golpe que imita instituições para obter dados. <b>Engenharia social</b>: manipulação psicológica.</li></ul>`,
['Worm NÃO precisa de hospedeiro nem de execução pelo usuário; vírus precisa.', 'Autenticação em dois fatores combina algo que você sabe, tem ou é.', 'Senha forte: longa, com letras, números e símbolos, única por serviço.'],
['<b>W</b>orm = <b>W</b>alk alone (anda sozinho).']);

T(s, 'if13', 'Antivírus, firewall, anti-spyware e backup', '5.3, 5.4',
`<p><b>Antivírus</b>: detecta e remove malwares por assinaturas e por análise de comportamento (heurística); precisa ser atualizado. <b>Firewall</b>: filtra o tráfego de rede segundo regras, bloqueando conexões não autorizadas; não remove vírus. <b>Anti-spyware</b>: foca em programas espiões.</p>
<p><b>Backup</b>: cópia de segurança.</p>
<ul><li><b>Completo (normal)</b>: copia tudo e marca os arquivos como copiados.</li>
<li><b>Incremental</b>: copia só o que mudou desde o último backup (completo ou incremental); restauração exige o completo + todos os incrementais.</li>
<li><b>Diferencial</b>: copia tudo o que mudou desde o último completo; restauração exige o completo + o último diferencial.</li></ul>
<p>Regra 3-2-1: 3 cópias, em 2 mídias diferentes, 1 fora do local.</p>`,
['Firewall não substitui antivírus (e vice-versa).', 'O incremental é o mais rápido de fazer e o mais lento de restaurar.', 'Backup na mesma mídia dos dados originais não protege contra falha do disco.'],
['<b>I</b>ncremental = desde o último backup de <b>qualquer</b> tipo. <b>D</b>iferencial = desde o último completo.']);
}
