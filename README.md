# Links Mariana

Este projeto é uma árvore de links personalizada desenvolvida com **React**, **TypeScript** e **Vite**. O site está configurado e testado para ser hospedado no GitHub e publicado na **Vercel**.

## 🚀 Como Executar Localmente

### Pré-requisitos
Certifique-se de ter o **Node.js** instalado na sua máquina.

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
   O site estará disponível no endereço indicado no terminal (geralmente `http://localhost:3000`).

---

## 🐙 Como Subir para o GitHub

Siga o passo a passo abaixo para colocar o seu projeto no GitHub:

1. **Abra o terminal** na pasta do projeto.
2. **Inicialize o repositório Git**:
   ```bash
   git init
   ```
3. **Adicione os arquivos ao Git**:
   ```bash
   git add .
   ```
4. **Faça o primeiro commit**:
   ```bash
   git commit -m "feat: inicializando projeto"
   ```
5. **Crie um repositório vazio no GitHub**:
   - Vá para o seu [GitHub](https://github.com/) e clique em **New** (Novo repositório).
   - Dê um nome ao repositório (ex: `links-mariana`).
   - Mantenha como **Public** ou **Private** (conforme sua preferência) e **não** adicione arquivos README, .gitignore ou licença (pois o projeto já os possui).
   - Clique em **Create repository**.

6. **Defina o branch principal e envie o código**:
   Copie a URL do repositório criado (ex: `https://github.com/seu-usuario/links-mariana.git`) e execute os comandos:
   ```bash
   git branch -M main
   git remote add origin https://github.com/seu-usuario/links-mariana.git
   git push -u origin main
   ```
   *(Substitua a URL acima pela URL do seu repositório)*

---

## ⚡ Como Fazer o Deploy na Vercel

Depois que o código estiver no GitHub, o deploy na Vercel é super simples e automático:

1. Acesse o site da [Vercel](https://vercel.com/) e faça login usando sua conta do **GitHub**.
2. No painel da Vercel, clique em **Add New...** e depois em **Project**.
3. Na lista de repositórios do GitHub, encontre o repositório `links-mariana` (ou o nome que você escolheu) e clique em **Import**.
4. A Vercel detectará automaticamente que o projeto utiliza **Vite**.
5. Não há necessidade de alterar as configurações padrão:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Se houver alguma variável de ambiente no futuro, você pode inseri-la em *Environment Variables*, mas para a versão atual estática não é necessário nada além do padrão.
7. Clique no botão **Deploy**.
8. Pronto! Em menos de um minuto seu site estará no ar com um link público gratuito (ex: `links-mariana.vercel.app`). Toda vez que você fizer um novo `git push`, a Vercel atualizará o site automaticamente.
