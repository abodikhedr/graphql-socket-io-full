FROM node:24.18.1

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

CMD ["npm","run","docker"]