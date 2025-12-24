FROM alpine
RUN apk add nodejs npm python3 make g++
WORKDIR /app
RUN npm init -y
RUN npm i express ws node-pty
COPY index.* ./
EXPOSE 3000
CMD ["node","index.js"]