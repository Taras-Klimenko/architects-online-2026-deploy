// загружаем переменные окружения
require('./config/loadEnv');

// импорты
const express = require('express');
const serverConfig = require('./config/serverConfig');
const apiRouter = require('./routes/apiRouter');
const viewRouter = require('./routes/viewRouter');
const http = require('http');
const initChatSocket = require('./ws/chatSocket');

// создаём экземпляр серверного приложения
const app = express();

// конфигурация приложения, подключение middleware
serverConfig(app);

// подключаем главный роутер по пути /api
app.use('/api', apiRouter);

app.use('/', viewRouter);

const PORT = process.env.PORT ?? 3000;

// Делаем новый HTTP-сервер для взаимодействия как по протоколу HTTP, так и по протоколу WebSocket
const server = http.createServer(app);
initChatSocket(server);

// запускаем приложение на указанном порту
server.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
