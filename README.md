# FisioClick — Plataforma de Avaliação, Evolução e Alta Fisioterapêutica

Plataforma web simples, rápida e **100% gratuita** para fisioterapia ambulatorial/clínica, baseada em **ícones clicáveis** (mínimo de digitação), com acesso por **Gmail** controlado pelo administrador, **isolamento individual de pacientes** e **geração de PDF / impressão** em folha A4.

Funciona como uma **página de internet** direto no navegador do computador, tablet ou celular — **sem precisar instalar nada**.

---

## Principais Recursos

- **Avaliação Inicial por Ícones:** Área/perfil clínico, **Mapa Corporal SVG clicável** (frente e costas), **Escala de Dor EVA (0–10)**, sinais/sintomas e objetivos terapêuticos com geração automática do resumo clínico.
- **Evolução Rápida em Cliques:** Registro de cada sessão em segundos (estado na chegada, EVA do dia, condutas realizadas e resposta à sessão) + **gráfico visual da evolução da dor (EVA)** + histórico cronológico.
- **Alta Fisioterapêutica:** Comparativo automático `EVA Inicial → EVA Final`, total de sessões, motivo da alta, condição funcional e orientações pós-alta.
- **Gerar PDF / Imprimir (A4):** Ficha de Avaliação e Resumo de Alta prontos para imprimir ou salvar em PDF no celular e no PC, incluindo nome do fisioterapeuta, CREFITO e linha de assinatura.
- **Adição de Profissionais por Gmail (Custo Zero):** O administrador (`hernanivalinote@gmail.com`) libera ou desativa o acesso de outros fisioterapeutas apenas informando o **Gmail** na aba **Equipe**. Cada profissional vê **somente os próprios pacientes**, protegido no servidor pelas regras do Firestore (`firestore.rules`).

---

## Como ativar no seu Firebase gratuito (Plano Spark — R$ 0)

Você pode fazer tudo direto pelo navegador, sem instalar nada no computador:

### 1. Ativar Login com Google (Firebase Authentication)
1. Acesse o [Console do Firebase](https://console.firebase.google.com/) e crie ou abra seu projeto.
2. No menu esquerdo, clique em **Criação → Authentication** e clique em **Vamos começar**.
3. Na aba **Sign-in method**, clique em **Google**, ative a chave e clique em **Salvar**.
4. Na aba **Configurações → Domínios autorizados**, adicione o domínio onde a página ficará publicada (ex.: `hernanivalinote-coder.github.io` ou `seu-projeto.web.app`).

### 2. Criar o Banco de Dados e colar as Regras de Segurança (Cloud Firestore)
1. No menu esquerdo, clique em **Criação → Firestore Database → Criar banco de dados**.
2. Escolha a região (ex.: `southamerica-east1` — São Paulo) e inicie em **modo de produção**.
3. Abra a aba **Regras** no Firestore, copie todo o conteúdo do arquivo [`firestore.rules`](./firestore.rules) deste repositório, cole lá e clique em **Publicar**.
   - O e-mail `hernanivalinote@gmail.com` já está configurado como administrador principal.

### 3. Conectar o seu `firebaseConfig`
1. No Console do Firebase, clique na engrenagem **Configurações do projeto → Seus aplicativos → Web (`</>`)** para registrar um app web (não precisa marcar Hosting se for usar GitHub Pages).
2. Copie os valores de `firebaseConfig`.
3. Edite o arquivo [`public/js/firebase-config.js`](./public/js/firebase-config.js) (pode editar direto aqui no site do GitHub clicando no ícone de lápis) substituindo os campos `"COLE_AQUI_..."` pelos dados do seu projeto e salve.

> Enquanto os campos de `public/js/firebase-config.js` não forem preenchidos, a página funciona automaticamente em **Modo Demonstração Local** para testes.

---

## Como publicar como página de internet grátis (sem instalar nada)

### Opção A — GitHub Pages (mais simples, zero instalação)
1. No repositório no GitHub, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. Pronto! A cada alteração na branch `main`, o site é publicado automaticamente em:
   `https://hernanivalinote-coder.github.io/Evolucao/`
4. Lembre-se de incluir `hernanivalinote-coder.github.io` em **Authentication → Settings → Authorized domains** no Firebase.

### Opção B — Firebase Hosting (se já usa CLI do Firebase)
```bash
firebase login
firebase use --add
firebase deploy
```

---

## Como adicionar novos profissionais por Gmail

1. Entre na plataforma clicando em **Entrar com Google** com o e-mail `hernanivalinote@gmail.com`.
2. Abra a aba **Equipe (Gmail)**.
3. Digite o **Gmail** do fisioterapeuta (ex.: `colega@gmail.com`), nome e CREFITO opcionais, e clique em **Autorizar Gmail**.
4. Envie o link da página para o profissional: ele clica em **Entrar com Google** e já acessa o próprio painel exclusivo de pacientes.
