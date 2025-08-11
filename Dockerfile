# Etapa 1: Build da aplicação
FROM node:18-alpine AS builder

# Diretório de trabalho
WORKDIR /app

# Copia package.json e package-lock.json (ou yarn.lock)
COPY package*.json ./

# Instala dependências
RUN npm ci --production=false

# Copia todo o código-fonte
COPY . .

# Faz o build da aplicação
RUN npm run build

# Etapa 2: Container final para rodar a aplicação otimizada
FROM node:18-alpine AS runner

WORKDIR /app

# Copia somente arquivos essenciais da etapa build
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Define variável ambiente para modo produção
ENV NODE_ENV=production

# Expõe a porta padrão Next.js
EXPOSE 3000

# Comando para iniciar o servidor Next.js em produção
CMD ["npm", "start"]
