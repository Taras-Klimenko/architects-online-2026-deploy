const AuthService = require('../services/AuthService');
const formatResponse = require('../utils/formatResponse');
const bcrypt = require('bcrypt');
const { User } = require('../db/models');
const generateTokens = require('../utils/generateTokens');
const cookieConfig = require('../config/cookieConfig');

class AuthController {
  // регистрация
  static async register(req, res) {
    const { name, email, password } = req.body;

    const { isValid, error } = User.validateRegistrationData({
      name,
      email,
      password,
    });

    if (!isValid) {
      return res
        .status(400)
        .json(formatResponse(400, 'Ошибка валидации', null, error));
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
      const existingUser = await AuthService.findUserByEmail(normalizedEmail);

      if (existingUser) {
        return res
          .status(400)
          .json(
            formatResponse(
              400,
              'Пользователь с таким email уже зарегистрирован',
            ),
          );
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await AuthService.createUser({
        name,
        email,
        password: hashedPassword,
      });

      if (!newUser) {
        return res
          .status(500)
          .json(formatResponse(500, 'Ошибка при регистрации пользователя'));
      }

      delete newUser.password;

      const { accessToken, refreshToken } = generateTokens({ user: newUser });

      return res
        .status(201)
        .cookie('refreshToken', refreshToken, cookieConfig)
        .json(
          formatResponse(201, 'Пользователь зарегистрирован успешно', {
            user: newUser,
            accessToken,
          }),
        );
    } catch (error) {
      console.log(`===== AuthController.register =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }

  // вход (логин)
  static async login(req, res) {
    const { email, password } = req.body;

    const { isValid, error } = User.validateLoginData({
      email,
      password,
    });

    if (!isValid) {
      return res
        .status(400)
        .json(formatResponse(400, 'Ошибка валидации', null, error));
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
      const existingUser = await AuthService.findUserByEmail(normalizedEmail);

      if (!existingUser) {
        return res
          .status(404)
          .json(formatResponse(404, 'Пользователь с такими данными не найден'));
      }

      const isValidPassword = await bcrypt.compare(
        password,
        existingUser.password,
      );

      if (!isValidPassword) {
        return res
          .status(400)
          .json(formatResponse(400, 'Неверные данные для входа'));
      }

      delete existingUser.password;

      const { accessToken, refreshToken } = generateTokens({
        user: existingUser,
      });

      return res
        .status(200)
        .cookie('refreshToken', refreshToken, cookieConfig)
        .json(
          formatResponse(200, 'Успешный вход в приложение', {
            user: existingUser,
            accessToken,
          }),
        );
    } catch (error) {
      console.log(`===== AuthController.login =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }

  // вЫход
  static async logout(req, res) {
    try {
      return res
        .status(200)
        .clearCookie('refreshToken')
        .json(formatResponse(200, 'Успешный выход'));
    } catch (error) {
      console.log(`===== AuthController.logout =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }

  // продление сессии пользователя
  static async refresh(req, res) {
    const { user } = res.locals;

    try {
      const { accessToken, refreshToken } = generateTokens({
        user,
      });

      return res
        .status(200)
        .cookie('refreshToken', refreshToken, cookieConfig)
        .json(
          formatResponse(200, 'Сессия продлена успешно', {
            user,
            accessToken,
          }),
        );
    } catch (error) {
      console.log(`===== AuthController.refresh =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }
}

module.exports = AuthController;
