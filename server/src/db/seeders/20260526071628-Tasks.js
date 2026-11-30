'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'Users',
      [
        {
          name: 'test',
          email: 'test@example.com',
          password: 'SecurePass123!',
        },
      ],
      {},
    );

    await queryInterface.bulkInsert(
      'Tasks',
      [
        {
          title: 'Продать гараж',
          text: 'Дорого',
          user_id: 1,
        },
        {
          title: 'Купить слона',
          text: 'Подешевле',
          user_id: 1,
        },
        {
          title: 'Разобраться в Express',
          text: 'бесценно',
          user_id: 1,
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Tasks', null, {});
  },
};
