FROM node:22

# Define o diretório de trabalho dentro do contêiner
WORKDIR /app

# Copia apenas package.json e package-lock.json para aproveitar cache de build
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia os arquivos do projeto para dentro do contêiner
COPY . .

RUN npm run build

# Expõe a porta (altere conforme necessário)
EXPOSE 3006

# Comando para iniciar a aplicação
CMD ["npm", "start"]
