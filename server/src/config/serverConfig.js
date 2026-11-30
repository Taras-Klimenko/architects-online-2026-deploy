const express = require('express');
const morgan = require('morgan');
const path = require('path');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const removeXPoweredByHeader = require('../middleware/removeXPoweredByHeader');

const corsOptions = {
  origin: ['http://localhost:5173'],
  credentials: true,
};

function serverConfig(app) {
  app.use(morgan('dev')); // подключаем логирование запросов
  app.use(cors(corsOptions));
  app.use(cookieParser());
  app.use(express.urlencoded({ extended: true })); // подключаем чтение данных из формы
  app.use(express.json()); // подключаем парсинг json в теле запроса
  app.use(express.static(path.join(__dirname, '../public'))); // подключаем раздачу статических файлов
  app.use(removeXPoweredByHeader);
}

module.exports = serverConfig;
