# Trilha Soldado CBM/AL

Plataforma de estudos para o concurso do CBM/AL, Cargo 2: Soldado Combatente (QPBM/1), banca Cebraspe.
Site estático (HTML, CSS e JavaScript puros). Não precisa de servidor nem de banco de dados: o progresso fica salvo no navegador (localStorage).

## Estrutura

- `public/index.html`: o site pronto para publicar (arquivo único).
- `src/`: arquivos-fonte. Edite aqui e rode `npm run build` (ou `sh build.sh`) para gerar de novo o `public/index.html`.
  - `10-*.js` a `22-*.js`: matérias e resumos da Trilha.
  - `30-*.js` a `47-*.js`: banco de questões (1.141 itens Certo/Errado).
  - `48-ajustes.js`: reescreve alguns itens (pelo id) para equilibrar gabaritos Certo/Errado.
  - `90-app.js`: a aplicação (trilha, repetição espaçada, simulado).
  - `head.html`: visual (CSS) e ícones.
- `firebase.json` e `.firebaserc`: configuração do Firebase Hosting.
- `vercel.json`: configuração da Vercel.

## Testar no computador

```
npx serve public
```
Abra o endereço que aparecer (geralmente http://localhost:3000).

## Publicar na Vercel

Opção 1, pelo site: crie um repositório no GitHub com esta pasta, entre em vercel.com, clique em "Add New > Project", escolha o repositório e clique em "Deploy". O `vercel.json` já diz que a pasta publicada é `public`.

Opção 2, pelo terminal:
```
npm i -g vercel
vercel login
vercel --prod
```

## Publicar no Firebase Hosting

1. Crie um projeto em console.firebase.google.com.
2. Troque `COLOQUE-AQUI-O-ID-DO-SEU-PROJETO-FIREBASE` no arquivo `.firebaserc` pelo ID do projeto.
3. No terminal, dentro desta pasta:
```
npm i -g firebase-tools
firebase login
firebase deploy --only hosting
```
O endereço final aparece no terminal (algo como https://seu-projeto.web.app).

## Adicionar questões

Pelo próprio site: Questões > Importar JSON. Ou no código: acrescente linhas `q('codigo-do-assunto', 'enunciado', 'C' ou 'E', 'comentário')` no fim dos arquivos `src/3*.js` e rode o build. Sempre acrescente no fim, para não bagunçar o histórico de quem já respondeu.

## Observações

- O progresso é salvo por navegador. Para levar para outro aparelho, use Questões > Backup (copiar e colar).
- O edital não fixa o número de itens por disciplina; a divisão do simulado é uma estimativa.
