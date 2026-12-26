FROM node:14.17.4-alpine as builder

ENV NG_CLI_ANALYTICS=false

RUN npm install -g npm@8
RUN npm install -g @angular/cli@11.2.19

WORKDIR /app

COPY package*.json .npmrc ./

RUN npm ci

COPY . .

EXPOSE 4200

CMD ["ng", "serve", "--host", "0.0.0.0", "--poll=2000", "--port", "4200", "--disable-host-check"]
