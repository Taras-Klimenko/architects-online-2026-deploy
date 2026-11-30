'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.hasMany(models.Task, { foreignKey: 'user_id' });
    }

    static validateEmail(email) {
      const emailPattern = /^[A-z0-9!-_%.]+@[A-z0-9.-]+\.[A-z]{2,}$/;
      return emailPattern.test(email);
    }

    static validatePassword(password) {
      const hasUpperCase = /[A-Z]/; // проверяет налчие заглавных букв в пароле
      const hasLowerCase = /[a-z]/; // проверяет налчие строчных букв в пароле
      const hasDigit = /[\d]/; // проверяет налчие цифр в пароле
      const hasSpecialCharacters = /[!@#$%^&*()-+[\]{}<>,."']/; // проверяет налчие спецсимволов в пароле
      const isValidLength = password.length >= 8; // проверяет длину пароля

      if (
        !hasUpperCase.test(password) ||
        !hasLowerCase.test(password) ||
        !hasDigit.test(password) ||
        !hasSpecialCharacters.test(password) ||
        !isValidLength
      ) {
        return false;
      }
      return true;
    }

    static validateRegistrationData(data) {
      const { name, email, password } = data;

      if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return { isValid: false, error: 'Некорректное имя пользователя' };
      }

      if (
        !email ||
        typeof email !== 'string' ||
        email.trim().length === 0 ||
        !this.validateEmail(email)
      ) {
        return {
          isValid: false,
          error: 'Некорректный адрес электронной почты',
        };
      }

      if (
        !password ||
        typeof password !== 'string' ||
        password.trim().length === 0 ||
        !this.validatePassword(password)
      ) {
        return {
          isValid: false,
          error: 'Некорректный пароль',
        };
      }

      return { isValid: true, error: null };
    }

    static validateLoginData(data) {
      const { email, password } = data;

      if (
        !email ||
        typeof email !== 'string' ||
        email.trim().length === 0 ||
        !this.validateEmail(email)
      ) {
        return {
          isValid: false,
          error: 'Некорректный адрес электронной почты',
        };
      }

      if (
        !password ||
        typeof password !== 'string' ||
        password.trim().length === 0 ||
        !this.validatePassword(password)
      ) {
        return {
          isValid: false,
          error: 'Некорректный пароль',
        };
      }

      return { isValid: true, error: null };
    }
  }
  User.init(
    {
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'User',
      hooks: {
        beforeCreate: (newUser) => {
          newUser.email = newUser.email.trim().toLowerCase();
        },
      },
    },
  );
  return User;
};
